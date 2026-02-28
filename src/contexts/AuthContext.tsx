import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { useNavigate } from 'react-router-dom';
import { supabase } from '@/lib/supabase';
import type { Employee, Division, Branch } from '@/lib/supabase';
import type { AuthUser } from '@/types/auth';

type AuthContextType = {
  user: AuthUser | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (username: string, password: string) => Promise<void>;
  logout: () => void;
  hasPermission: (featureId: string) => boolean;
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    // Check if user is already logged in
    const storedUser = localStorage.getItem('authUser');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
    setIsLoading(false);
  }, []);

  const login = async (username: string, password: string) => {
    setIsLoading(true);
    try {
      // 1. Find employee by username
      const { data: employees, error: employeeError } = await supabase
        .from('employees')
        .select('*')
        .eq('username', username)
        .limit(1);

      if (employeeError) throw employeeError;

      if (!employees || employees.length === 0) {
        throw new Error('Username tidak ditemukan');
      }

      const employee = employees[0] as Employee;

      // 2. Verify password
      if (employee.password !== password) {
        throw new Error('Password salah');
      }

      if (!employee.is_active) {
        throw new Error('Akun ini telah dinonaktifkan');
      }

      // 3. Fetch Division and Branch details
      let divisionName = 'Unknown';
      let branchName = 'Unknown';
      let allowedFeatures: string[] = [];

      if (employee.division_id) {
        try {
          const { data: division, error: divisionError } = await supabase
            .from('divisions')
            .select('*')
            .eq('id', employee.division_id)
            .single();

          if (!divisionError && division) {
            const div = division as Division;
            divisionName = div.name;
            allowedFeatures = Array.isArray(div.features) ? div.features : [];
          }
        } catch (e) {
          console.error('Failed to fetch division', e);
        }
      }

      if (employee.branch_id) {
        try {
          const { data: branch, error: branchError } = await supabase
            .from('branches')
            .select('*')
            .eq('id', employee.branch_id)
            .single();

          if (!branchError && branch) {
            branchName = (branch as Branch).name;
          }
        } catch (e) {
          console.error('Failed to fetch branch', e);
        }
      }

      // 4. Create session
      const authUser: AuthUser = {
        id: employee.id,
        fullName: employee.full_name,
        username: employee.username,
        divisionId: employee.division_id || '',
        divisionName,
        branchId: employee.branch_id || '',
        branchName,
        role: divisionName.toLowerCase(),
        features: allowedFeatures,
      };

      setUser(authUser);
      localStorage.setItem('authUser', JSON.stringify(authUser));
      navigate('/');
    } catch (error: any) {
      console.error('Login error:', error);
      throw new Error(error.message || 'Login gagal');
    } finally {
      setIsLoading(false);
    }
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('authUser');
    navigate('/login');
  };

  const hasPermission = (featureId: string): boolean => {
    if (!user) return false;

    // Owner always has access
    if (user.username === 'yanri' || user.divisionName === 'Owner') return true;

    // Check if featureId exists in user's allowed features
    return user.features.includes(featureId);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: !!user,
        isLoading,
        login,
        logout,
        hasPermission,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
}
