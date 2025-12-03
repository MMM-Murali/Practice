function withBorder(Component) {
  return function EnhancedComponent(props) {
    return (
      <div style={{ border: "2px solid red", padding: "10px" }}>
        <Component {...props} />
      </div>
    );
  };
}

function Hello() {
  return <h1>Hello World</h1>;
}

const HelloWithBorder = withBorder(Hello);
export default HelloWithBorder;
