import React from "react"

/**
 * Project planning:
 * 
 * Questions to ask yourself before writing any code:
 * 
 * - What are the main containers of elements I need
 *   in this app?
 * The header part, which is static,
 * Next is the winning or loosing condition windows,
 * NExt is languages left
 * Next is keywoard window
 * Next is keyboard
 * And last is New Game button
 * Keyboard and Languages window need to be connected, so when there is wrong symbol typed it elminates one language
 * 
 * - What values will need to be saved in state vs.
 *   what values can be derived from the state?
 * State: Keyboard
 * Derived from state: Keywoard and resoult, new game button,
 * 
 * - How will the user interact with the app? What
 *   events do I need to handle?
 * Onclick function when clicking symbol on keyboard, newgame button function,
 * 
 */

export default function Hangman() {
    return (
        <main>
            Game goes here
        </main>
    )
}
