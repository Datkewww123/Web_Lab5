import { useEffect, useReducer } from "react";
const initialState = {
  status: "idle",
  data: null,
  error: null
};

function fetchReducer(state, action) {
  switch (action.type) {
    case "FETCH_INIT":
      if (state.status !== "idle" && state.status !== "rejected") {
        return state;
      }
      return { status: "loading", data: null, error: null };

    case "FETCH_SUCCESS":
      if (state.status !== "loading") return state;
      return { status: "resolved", data: action.payload, error: null };

    case "FETCH_FAILURE":
      if (state.status !== "loading") return state;
      return { status: "rejected", data: null, error: action.payload };

    default:
      return state;
  }
}

export default function UserProfile() {
  const [state, dispatch] = useReducer(fetchReducer, initialState);

  useEffect(() => {
    dispatch({ type: "FETCH_INIT" });

    fetch("https://jsonplaceholder.typicode.com/users/1")
      .then((res) => res.json())
      .then((data) =>
        dispatch({ type: "FETCH_SUCCESS", payload: data })
      )
      .catch((err) =>
        dispatch({ type: "FETCH_FAILURE", payload: err.message })
      );
  }, []);

  if (state.status === "loading") return <p>Loading...</p>;
  if (state.status === "rejected") return <p>Error: {state.error}</p>;

  if (state.status === "resolved") {
    return (
      <div>
        <h2>{state.data.name}</h2>
        <p>{state.data.email}</p>
      </div>
    );
  }

  return null;
}
