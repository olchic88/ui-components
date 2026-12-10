import { LinkIcon } from "../../../icons";
import "./blogCard.css";
import { Link } from "react-router";

export default function BlogCardReact({
  src,
  alt,
  width,
  height,
  badge,
  title,
  text,
}) {
  return (
    <article className="blog-card">
      <img
        className="blog-card-img"
        src={src}
        alt={alt}
        width={width}
        height={height}
      />
      <div className="blog-card-content">
        <span className="badge badge-success blog-card-badge">{badge}</span>
        <div className="blog-card-info">
          <div className="blog-card-title-desc">
            <h4 className="blog-card-title">{title}</h4>
            <p className="blog-card-text">{text}</p>
          </div>

          <Link
            className="blog-card-link"
            to="#"
            onClick={(event) => event.preventDefault()}
          >
            Read more
            <LinkIcon size={20} />
          </Link>
        </div>
      </div>
    </article>
  );
}
