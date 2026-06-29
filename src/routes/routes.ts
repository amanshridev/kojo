import ScreenNameEnum from "./screenName.enum";
import NotificationsScreen from "../screen/Notification/NotificationScreen";
import Splash from "../screen/auth/Splash/Splash";
import OtpScreen from "../screen/auth/otp/OtpScreen";
import PrivacyPolicy from "../screen/Profile/privacy-policy/PrivacyPolicy";
import Login from "../screen/auth/login/LoginScreen";
import ProfileScreen from "../screen/Profile/profile-screen/EditProfileScreen";
import SignUpUI from "../screen/auth/signup/SignupScreen";
import PasswordReset from "../screen/auth/forgot-password/forgotPasswordScreen";
import CreateNewPassword from "../screen/auth/create-password/CreatePassword";
import AboutUs from "../screen/Profile/about/AboutScreen";
import ProfileSettingsScreen from "../screen/Profile/ProfileIndex";
import TearmsCodition from "../screen/Profile/tearms-conditions/TearmsCondition";
import NotificationsSetting from "../screen/Profile/notification-setting/NotificationsSetting";
import Onboarding from "../screen/auth/onboarding/Onboarding";
import TabNavigator from "../navigators/TabNavigation";
import SelectIdentityType from "../screen/auth/identity-verification/SelectIdentityType";
import UploadDocument from "../screen/auth/identity-verification/UploadDocument";
import FaceVerification from "../screen/auth/identity-verification/FaceVerification";
import ReviewDetails from "../screen/auth/identity-verification/ReviewDetails";
import Deposit from "../screen/other/Deposit/Deposit";
import DepositAddressScreen from "../screen/other/DepositAddress/DepositAddressScreen";
import DepositPendingScreen from "../screen/other/DepositPendingScreen/DepositPendingScreen";
import UploadProofScreen from "../screen/other/UploadProofScreen/UploadProofScreen";
import WithdrawConfirm from "../screen/other/WithdrawConfirm/WithdrawConfirm";
import WithdrawApproved from "../screen/other/WithdrawApproved/WithdrawApproved";
import WithdrawSuccess from "../screen/other/WithdrawSuccess/WithdrawSuccess";
import WithdrawAmount from "../screen/other/WithdrawAmount/WithdrawAmount";
import SupportChat from "../screen/SupportChat/SupportChat";
import SecurityScreen from "../screen/Profile/SecurityScreen/SecurityScreen";
import VerificationScreen from "../screen/Profile/VerificationScreen/VerificationScreen";
import VerificationPending from "../screen/Profile/VerificationPending/VerificationPending";
import ChangePasswordScreen from "../screen/Profile/change-password/ChangePasswordScreen";
import MembershipScreen from "../screen/Profile/MembershipScreen/MembershipScreen";
import LanguageScreen from "../screen/Profile/LanguageScreen/LanguageScreen";
import TradeBuyAdvertisement from "../screen/Trade/TradeBuyAdvertisement/TradeBuyAdvertisement";
import MarketTadeShow from "../screen/marketTadeShow/MarketTadeShow";
import InvestmentScreen from "../screen/Investment/InvestmentPlans";
import InvestmentPlans from "../screen/Investment/InvestmentPlans";
import InvestScreen from "../screen/Investment/InvestScreen";
import MyCodeScreen from "../screen/Qrcode/MyCodeScreen";
import ScannerScreen from "../screen/Qrcode/ScannerScreen";
import SellTrade from "../screen/Sell/SellTrade";

const _routes: any = {
  REGISTRATION_ROUTE: [
    {
      name: ScreenNameEnum.SPLASH_SCREEN,
      Component: Splash,
    },
    {
      name: ScreenNameEnum.MarketTadeShow,
      Component: MarketTadeShow,
    },

    {
      name: ScreenNameEnum.MembershipScreen,
      Component: MembershipScreen,
    },
    {
      name: ScreenNameEnum.TradeBuyAdvertisement,
      Component: TradeBuyAdvertisement,
    },

    {
      name: ScreenNameEnum.LanguageScreen,
      Component: LanguageScreen,
    },
    {
      name: ScreenNameEnum.Login,
      Component: Login,
    },
    {
      name: ScreenNameEnum.Onboarding,
      Component: Onboarding,
    },
    {
      name: ScreenNameEnum.Sinup,
      Component: SignUpUI,
    },
    {
      name: ScreenNameEnum.UploadProofScreen,
      Component: UploadProofScreen,
    },
    {
      name: ScreenNameEnum.PasswordReset,
      Component: PasswordReset,
    },
    {
      name: ScreenNameEnum.CreateNewPassword,
      Component: CreateNewPassword,
    },

    {
      name: ScreenNameEnum.OtpScreen,
      Component: OtpScreen,
    },
    {
      name: ScreenNameEnum.InvestmentPlans,
      Component: InvestmentPlans,
    },


    {
      name: ScreenNameEnum.InvestScreen,
      Component: InvestScreen,
    },



    {
      name: ScreenNameEnum.EditProfile,
      Component: ProfileScreen,
    },
    {
      name: ScreenNameEnum.ProfileSetup,
      Component: ProfileSettingsScreen,
    },
    {
      name: ScreenNameEnum.Deposit,
      Component: Deposit,
    },



    {
      name: ScreenNameEnum.PrivacyPolicy,
      Component: PrivacyPolicy,
    },
    {
      name: ScreenNameEnum.LegalPoliciesScreen,
      Component: TearmsCodition,
    },

    {
      name: ScreenNameEnum.NotificationsScreen,
      Component: NotificationsScreen,
    },
    {
      name: ScreenNameEnum.TabNavigator,
      Component: TabNavigator,
    },
    {
      name: ScreenNameEnum.NotificationsSetting,
      Component: NotificationsSetting,
    },
    {
      name: ScreenNameEnum.IdentityVerificationSelect,
      Component: SelectIdentityType,
    },

    {
      name: ScreenNameEnum.IdentityVerificationUpload,
      Component: UploadDocument,
    },
    {
      name: ScreenNameEnum.SupportChat,
      Component: SupportChat,
    },
    {
      name: ScreenNameEnum.WithdrawAmount,
      Component: WithdrawAmount,
    },
    {
      name: ScreenNameEnum.IdentityVerificationFace,
      Component: FaceVerification,
    },
    {
      name: ScreenNameEnum.IdentityVerificationReview,
      Component: ReviewDetails,
    },
    {
      name: ScreenNameEnum.DepositAddress,
      Component: DepositAddressScreen,
    },
    {
      name: ScreenNameEnum.WithdrawConfirm,
      Component: WithdrawConfirm,
    },
    {
      name: ScreenNameEnum.WithdrawApproved,
      Component: WithdrawApproved,
    },
    {
      name: ScreenNameEnum.WithdrawSuccess,
      Component: WithdrawSuccess,
    },
    {
      name: ScreenNameEnum.SecurityScreen,
      Component: SecurityScreen,
    },
    {
      name: ScreenNameEnum.SellTrade,
      Component: SellTrade,
    },
    {
      name: ScreenNameEnum.DepositPendingScreen,
      Component: DepositPendingScreen,
    },
    {
      name: ScreenNameEnum.MyCodeScreen,
      Component: MyCodeScreen,
    },
    {
      name: ScreenNameEnum.ScannerScreen,
      Component: ScannerScreen,
    },
    {
      name: ScreenNameEnum.VerificationScreen,
      Component: VerificationScreen,
    },
    {
      name: ScreenNameEnum.VerificationPending,
      Component: VerificationPending,
    },
    {
      name: ScreenNameEnum.changePassword,
      Component: ChangePasswordScreen,
    },
  ],
};


export default _routes;
