import { FiUser } from "react-icons/fi";

const User = () => {
    return (
        <div className="flex items-center justify-between px-5 py-4 bg-[#1a1a1a] rounded-xl border border-white/10 m-5">
            <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-rose-500/15 border border-rose-500/40 flex items-center justify-center">
                    <FiUser className="text-rose-500 text-2xl" />
                </div>
                <p className="text-gray-500 text-sm">user.official.123</p>
            </div>
        </div>
    );
};

export default User;
