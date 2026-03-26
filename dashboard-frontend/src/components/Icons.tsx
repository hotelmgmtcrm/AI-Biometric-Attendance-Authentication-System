import { 
  Users, 
  Calendar, 
  LayoutDashboard, 
  Settings, 
  Fingerprint, 
  LogOut,
  AlertTriangle
} from "lucide-react";

export const UsersIcon = (props: any) => <Users {...props} />;
export const CalendarIcon = (props: any) => <Calendar {...props} />;
export const ChartBarIcon = (props: any) => <LayoutDashboard {...props} />;
export const SettingsIcon = (props: any) => <Settings {...props} />;
export const BioIcon = (props: any) => <Fingerprint {...props} />;
export const LogoutIcon = (props: any) => <LogOut {...props} />;
export const WarningIcon = (props: any) => <AlertTriangle {...props} />;
