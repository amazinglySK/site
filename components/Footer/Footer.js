export default function Footer() {
    let year = new Date().getFullYear();
    return (
        <div className="mt-16 mb-4 flex flex-wrap justify-between gap-x-2 gap-y-1 text-[0.6875rem] sm:text-sm">
            <span>
                Made with love by{" "}
                <a href="https://github.com/amazinglysk">amazinglysk</a>
            </span>
            <span>&copy; Shashwat Krishna {year}</span>
        </div>
    );
}
