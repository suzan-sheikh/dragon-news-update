import { Link } from "react-router";

const Login = () => {
  return (
    <div className="flex min-h-screen items-center justify-center">
      <form action="">
        <div className="card bg-base-100 w-full shrink-0 shadow-2xl">
          <h2 className="text-2xl font-bold text-center py-5">Login Now</h2>
          <div className="card-body w-2xl p-6 flex items-center justify-center">
            <fieldset className="fieldset">
              <label className="label">Email</label>
              <input type="email" className="input" placeholder="Email" />
              <label className="label">Password</label>
              <input type="password" className="input" placeholder="Password" />
              <div>
                <a className="link link-hover">Forgot password?</a>
              </div>
              <button className="btn btn-neutral mt-4">Login</button>
              <p className="font-semibold text-center py-4">Dont’t Have An Account ? <Link className="text-secondary" to="/auth/register">Register</Link></p>
            </fieldset>
          </div>
        </div>
      </form>
    </div>
  );
};

export default Login;
