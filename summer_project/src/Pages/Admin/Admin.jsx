import { useEffect, useState } from "react";
import { IoPersonOutline } from "react-icons/io5";
import TopNav from "../../Components/Layouts/TopNav";
import Sidebar from "../../Components/Layouts/Sidebar";
import { useAppDispatch, useAppSelector } from "../../store/hooks";
import {
  fetchProfile,
  updateProfile,
  clearSaved,
  selectProfile,
  selectProfileLoading,
  selectProfileSaving,
  selectProfileError,
  selectProfileSaved,
} from "../../store/slices/adminSlice";
import { validateProfileForm } from "../validator/profileValidator";

const inputClass =
  "shadow appearance-none border rounded py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline w-full max-w-md";

const Admin = () => {
  const dispatch = useAppDispatch();
  const profile = useAppSelector(selectProfile);
  const loading = useAppSelector(selectProfileLoading);
  const saving = useAppSelector(selectProfileSaving);
  const apiError = useAppSelector(selectProfileError);
  const saved = useAppSelector(selectProfileSaved);

  const [AEmail, setAEmail] = useState("");
  const [APassword, setAPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [formError, setFormError] = useState("");

  useEffect(() => {
    dispatch(clearSaved());
    dispatch(fetchProfile());
  }, [dispatch]);

  useEffect(() => {
    if (profile) setAEmail(profile.AEmail || "");
  }, [profile]);

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (saving) return;
    dispatch(clearSaved());

    const message = validateProfileForm({ AEmail, APassword, confirmPassword });
    setFormError(message);
    if (message) return;

    const result = await dispatch(updateProfile({ AEmail, APassword }));
    if (updateProfile.fulfilled.match(result)) {
      setAPassword("");
      setConfirmPassword("");
    }
  };

  const error = formError || apiError;

  return (
    <div>
      <TopNav />
      <Sidebar />
      <div className="ml-64 mt-16 py-3">
        <header className="flex items-center bg-white text-black text-3xl font-bold pl-8 px-2 py-4 mb-8 border-b border-gray-200">
          <h2>Profile</h2>
        </header>

        {loading && !profile ? (
          <p className="ml-8 text-gray-600">Loading your profile...</p>
        ) : (
          <form onSubmit={handleSubmit} className="ml-8 mr-16 max-w-xl" noValidate>
            <div className="flex items-center mb-6">
              <IoPersonOutline className="text-6xl" />
              <div className="pl-5">
                <p className="text-sm text-gray-500">Username</p>
                <p className="font-medium text-xl">{profile?.AUsername || "-"}</p>
              </div>
            </div>

            <div className="mb-4">
              <label className="block text-black text-sm font-bold mb-2" htmlFor="AEmail">
                Email
              </label>
              <input
                id="AEmail"
                type="email"
                className={inputClass}
                value={AEmail}
                onChange={(e) => setAEmail(e.target.value)}
                autoComplete="email"
              />
            </div>

            <p className="text-sm text-gray-500 mb-2">
              Leave the password fields empty to keep your current password.
            </p>
            <div className="mb-4">
              <label className="block text-black text-sm font-bold mb-2" htmlFor="APassword">
                New password
              </label>
              <input
                id="APassword"
                type="password"
                className={inputClass}
                value={APassword}
                onChange={(e) => setAPassword(e.target.value)}
                autoComplete="new-password"
              />
            </div>
            <div className="mb-6">
              <label className="block text-black text-sm font-bold mb-2" htmlFor="confirmPassword">
                Confirm new password
              </label>
              <input
                id="confirmPassword"
                type="password"
                className={inputClass}
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                autoComplete="new-password"
              />
            </div>

            {error && (
              <p role="alert" className="mb-4 text-sm text-red-600">
                {error}
              </p>
            )}
            {saved && !error && (
              <p role="status" className="mb-4 text-sm text-green-700">
                Your profile was saved.
              </p>
            )}

            <button
              type="submit"
              disabled={saving || !profile}
              className="bg-blue-500 hover:bg-blue-700 disabled:opacity-50 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline"
            >
              {saving ? "Saving..." : "Save"}
            </button>
          </form>
        )}
      </div>
    </div>
  );
};

export default Admin;
