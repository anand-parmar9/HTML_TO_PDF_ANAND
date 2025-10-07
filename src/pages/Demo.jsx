import React from "react";

const Demo = function Timer() {
  const [time, setTime] = React.useState(0);

  React.useEffect(() => {
    const interval = setInterval(() => setTime(time + 1), 1000);
    return () => clearInterval(interval);
  }, [time]);

  return <h2>Time: {time}</h2>;
}

export default Demo;


