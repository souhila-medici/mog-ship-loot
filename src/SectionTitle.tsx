export type SectionTitleProps = {
  title: string;
};

export const SectionTitle = (props: SectionTitleProps) => (
  <h1 className={'py-8 text-center text-5xl'}>{props.title}</h1>
);
