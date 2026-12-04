type ResumeLinkProps = {
  className?: string;
  label?: string;
  onClick?: () => void;
};

export default function ResumeLink({
  className = "",
  label = "Download CV",
  onClick,
}: ResumeLinkProps) {
  return (
    <a
      href="/resume/Rehan_Ahemad_Shaikh_Resume.pdf"
      download="Rehan_Shaikh_CV.pdf"
      className={className}
      onClick={onClick}
    >
      {label}
      <span aria-hidden="true"> ↓</span>
    </a>
  );
}
