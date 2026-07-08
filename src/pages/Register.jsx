import { Link } from "react-router";

const Register = () => {
  return (
    <div className="flex min-h-screen items-center justify-center">
      <form action="">
        <div className="card bg-base-100 w-full shrink-0 shadow-2xl">
          <h2 className="text-2xl font-bold text-center py-5">
            Register your account
          </h2>
          <div className="card-body w-2xl p-6 flex items-center justify-center">
            <fieldset className="fieldset">
              {/* Name */}
              <label className="label">Your Name : </label>
              <input
                type="text"
                className="input"
                placeholder="Enter Your Name"
              />
              {/* Photo URL */}
              <label className="label">Photo URL : </label>
              <input
                type="text"
                className="input"
                placeholder="Your Photo URL"
              />
              {/* Email */}
              <label className="label">Email :</label>
              <input type="email" className="input" placeholder="Email" />
              {/* Password */}
              <label className="label">Password :</label>
              <input type="password" className="input" placeholder="Password" />

              <div>
                <a className="link link-hover">Forgot password?</a>
              </div>
              <button className="btn btn-neutral mt-4">Register</button>
              <p className="font-semibold text-center py-4">
                You Have An Account ?{" "}
                <Link className="text-secondary" to="/auth/login">
                  Login
                </Link>
              </p>
            </fieldset>
          </div>
        </div>
      </form>
    </div>
  );
};

export default Register;
