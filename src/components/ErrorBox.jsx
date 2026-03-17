const ErrorBox = ({ message }) =>
    message ? <div className="error-message">{message}</div> : null;
  
  export default ErrorBox;
  