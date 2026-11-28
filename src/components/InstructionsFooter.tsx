import "./GameScreen.css";

/**
 * Rövid iránymutatási útmutató a játéktábla alatt.
 */
export function InstructionsFooter() {
    return (
        <footer className="instructions-footer">
            <p>
                <strong>Irányítás:</strong> Mozgasd a lapkákat a {" "}
                <strong>nyilakkal</strong>, a <strong>WASD</strong> billentyűkkel vagy{" "}
                <strong>swipe-pal.</strong> Az azonos számok összeolvadnak!
            </p>
        </footer>
    );
}