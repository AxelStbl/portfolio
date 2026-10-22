import { getContent } from '../portfolioData';

export default function Footer({ language }) {
  const footer = getContent(language, 'footer');

  return (
    <footer className="border-t border-gray-800 py-8 px-4 text-center text-gray-500 text-sm bg-gray-950">
      <p>{footer.text}</p>
      {footer.projects?.length > 0 && (
        <p className="mt-2">
          {footer.projectsLabel}{' '}
          {footer.projects.map((project) => (
            <span key={project.url}>
              <a href={project.url} className="text-gray-300 underline underline-offset-2 hover:text-white">{project.name}</a>
              {' '}— {project.description}
            </span>
          ))}
        </p>
      )}
    </footer>
  );
}
