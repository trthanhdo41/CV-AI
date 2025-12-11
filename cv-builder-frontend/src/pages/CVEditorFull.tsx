import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { toast } from "sonner";
import { 
  Save, Sparkles, Eye, ArrowLeft, Plus, Trash2, 
  User, Briefcase, GraduationCap, Award, Code, 
  Activity, FileCheck, Globe, Heart
} from "lucide-react";
import VersionManager from "../components/VersionManager";
import ImageUpload from "../components/ImageUpload";
import { API_BASE_URL } from "../config";

interface Education {
  school: string;
  degree: string;
  major: string;
  gpa?: string;
  startDate: string;
  endDate: string;
  description?: string;
}

interface Experience {
  company: string;
  position: string;
  startDate: string;
  endDate: string;
  current: boolean;
  description: string;
}

interface Project {
  name: string;
  role: string;
  duration: string;
  description: string;
  technologies?: string;
}

interface ActivityItem {
  organization: string;
  role: string;
  duration: string;
  description: string;
}

interface CertificateItem {
  name: string;
  issuer: string;
  date: string;
}
