function UrlList({ urls }) {
  return (
    <ul>
      {urls.map((item, index) => (
        <li key={index}>
          Original: {item.original} → Short: {item.short}
        </li>
      ))}
    </ul>
  );
}

export default UrlList;
