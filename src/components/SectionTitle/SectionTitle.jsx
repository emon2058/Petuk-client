
const SectionTitle = ({ subtitle, title }) => {
    return (
        <div className="text-center mx-auto md:w-4/12 my-4">
            <p className="text-brown-400 mb-2">{subtitle}</p>
            <h2 className="text-4xl uppercase border-y-3 py-4">{title}</h2>
        </div>
    );
};

export default SectionTitle;