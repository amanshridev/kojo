import { useState } from 'react';
import { useNavigation } from '@react-navigation/native';
import { signupApi } from '../../../api/authApi/AuthApi';
import ScreenNameEnum from '../../../routes/screenName.enum';
import { errorToast } from '../../../utils/customToast';
import { Alert } from 'react-native';

interface Credentials {
  email: string;
  password: string;
  cpassword?: string;
  fullName: string;
  mobile: string;
  driverLicenseNumber: string;
  issuedState: string;
  issuedDate: string;
  language: string;
  dotNumber: string;
  mcNumber: string;
  companyName: string;
}

interface ValidationErrors {
  [key: string]: string;
}

const useSignup = () => {
  const navigation = useNavigation();
  const [credentials, setCredentials] = useState<Credentials>({
    email: '',
    password: '',
    cpassword: '',
    fullName: '',
    mobile: '',
    driverLicenseNumber: '',
    issuedState: '',
    issuedDate: '',
    language: '',
    dotNumber: '',
    mcNumber: '',
    companyName: '',
  });

  const [errors, setErrors] = useState<ValidationErrors>({});
  const [isLoading, setIsLoading] = useState(false);
  const [termsAccepted, setTermsAccepted] = useState(false);

  const handleChange = (field: keyof Credentials, value: string) => {
    setCredentials((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: '' }));
    }
    if (errors.general) {
      setErrors((prev) => ({ ...prev, general: '' }));
    }
  };

  const validateEmail = (email: string): boolean => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const validatePhone = (phone: string): boolean => {
    const phoneRegex = /^(?:\+1)?\d{10}$/;
    return phoneRegex.test(phone.replace(/[\s\-\(\)\+]/g, ''));
  };

  const validateFields = (): boolean => {
    const validationErrors: ValidationErrors = {};
    const {
      email,
      password,
      cpassword,
      mobile,
    } = credentials;

    if (!email.trim()) validationErrors.email = 'Email is required';
    else if (!validateEmail(email)) validationErrors.email = 'Please enter a valid email';

    if (!mobile.trim()) validationErrors.mobile = 'Mobile number is required';
    else if (!validatePhone(mobile)) validationErrors.mobile = 'Please enter a valid phone number';

    if (!password.trim()) validationErrors.password = 'Password is required';
    else if (password.length < 6) validationErrors.password = 'Password must be at least 6 characters';

    if (!cpassword?.trim()) validationErrors.cpassword = 'Confirm Password is required';
    else if (password !== cpassword) validationErrors.cpassword = 'Passwords do not match';

    if (!termsAccepted) validationErrors.general = 'Please accept Terms & Conditions';

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      console.log(validationErrors);
      return false;
    }

    return true;
  };

  const handleSignup = async () => {
    navigation.navigate(ScreenNameEnum.IdentityVerificationSelect as never);

    // if (!validateFields()) return;

    // setIsLoading(true);
    // setErrors({});

    // try {
    //   const signupData = {
    //     email: credentials.email.trim(),
    //     password: credentials.password,
    //     user_name: 'New User', // Default as it's removed from UI
    //     mobile_number: credentials.mobile.trim().startsWith('+') ? credentials.mobile.trim() : `+1${credentials.mobile.trim()}`,
    //     driver_license_number: '',
    //     issued_date: '',
    //     language: 'English',
    //     dot_number: '',
    //     mc_number: '',
    //     company_name: '',
    //     company_authorised: 'yes',
    //   };

    //   const response = await signupApi(signupData, setIsLoading);

    //   if (response.success) {
    //     navigation.navigate(ScreenNameEnum.IdentityVerificationSelect as never);
    //   }
    // } catch (error: any) {
    //   errorToast(error.message || 'Something went wrong. Please try again.');
    // } finally {
    //   setIsLoading(false);
    // }
  };

  return {
    credentials,
    errors,
    isLoading,
    termsAccepted,
    setTermsAccepted,
    handleChange,
    handleSignup,
  };
};

export default useSignup;