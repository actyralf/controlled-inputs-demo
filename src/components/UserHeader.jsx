export function UserHeader({ user, onLogout }) {
  if (user) {
    return (
      <button
        onClick={() => {
          onLogout();
        }}
      >
        Log out
      </button>
    );
  } else {
    return null;
  }
}
