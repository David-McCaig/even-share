interface PageHeaderProps {
  currentPage: string;
}

function PageHeader({ currentPage }: PageHeaderProps) {
  return (
    <div className="page-topbar flex items-center justify-between gap-4 mb-8 [&_h1]:text-[32px] [&_h1]:leading-[1.25] [&_h1]:font-semibold [&_h1]:m-0 max-[1279px]:flex-wrap max-[767px]:[&_h1]:text-[28px]">
      <h1>{currentPage}</h1>
    </div>
  );
}

export default PageHeader;
