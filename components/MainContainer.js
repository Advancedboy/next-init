const MainContainer = ({ children, keywords }) => {
  return (
    <>
      <div>{children}</div>

      <style jsx>{`
        .navbar {
          background: orange;
          padding: 15px;
        }

        .navbar p {
          color: white;
          font-size: 20px;
        }
      `}</style>
    </>
  );
};

export default MainContainer;
