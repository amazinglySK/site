export default function Footer() {
    let year = new Date().getFullYear();
    return (
        <div className="mx-auto my-4 flex w-4/5 flex-col items-center justify-center gap-4 text-center text-sm">
            <span>
                Made with 💖 by{" "}
                <a href="https://github.com/amazinglysk">amazinglysk</a>
            </span>
            <span>&copy; Shashwat Krishna {year}</span>
        </div>
    );
}
