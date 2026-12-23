import PageTitle from "../../../components/common/PageTitle.jsx";
import { useAuth } from "../../../hooks/useAuth.js";
import ChangePasswordForm from "./ChangePasswordForm.jsx";
import TextField from "../../../components/common/TextField.jsx";

export default function Profile({ canChangePassword = false }) {
  const { user } = useAuth();

  return (
    <>
      <PageTitle>Profile</PageTitle>
      <main className="m-[20px] rounded-[16px] bg-primary p-[20px] shadow-[0_0_0_0.9px_var(--color-border)]">
        <div className="flex flex-col gap-[20px]">
          <div className="flex gap-[20px]">
            <TextField id="name" label="Nama" value={user.name} disabled />
            <TextField id="email" label="Email" value={user.email} disabled />
          </div>
          <div className="flex gap-[20px]">
            <TextField id="role" label="Role" value={user.role} disabled />
            <div className="flex-[0.5]"></div>
          </div>
        </div>
        {canChangePassword && <ChangePasswordForm />}
      </main>
    </>
  );
}
