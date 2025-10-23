import { useRef, useState, memo } from "react";
import css from './reactic-cards-styles.css?inline';

if (typeof document !== 'undefined') {
    const style = document.createElement('style');
    style.textContent = css;
    document.head.appendChild(style);
}


const Card = memo(({ children, styles, className, width, height,
    flip = false, sink = false, reverseOrder = false, perspectiveLevel = 3 }) => {
    perspectiveLevel < 1 || perspectiveLevel > 10 ? perspectiveLevel = 3:null
    let animationPerforming = false
    const swipes = useRef([0, 1]) //Start of swipe, end of swipe
    let bodyRect = document.querySelector('body').getBoundingClientRect()
    const [xPerspective, setXperspective] = useState('0deg')
    const card = useRef(null);
    const [timeoutId, setTimeoutId] = useState(null);
    const [yPerspective, setYperspective] = useState('0deg')
    const [currentFace, setCurrentFace] = useState(reverseOrder === true ? 1 : 0)
    let conf = {
        maxDeg: 5
    }
    return (
        <div ref={card} className={`reactic-cards-card ${className || ''}`} style={
            {
                '--xPerspective': xPerspective, '--yPerspective': yPerspective,
                width: width || '', height: height || ''

            }}
            onMouseDown={(e) => {
                swipes.current[0] = e.clientX
            }}

            onMouseUp={(e) => {
                if (!flip) return
                const cardRect = card.current.getBoundingClientRect()
                const minDifference = cardRect.width ? cardRect.width * 0.1 : 150
                swipes.current[1] = e.clientX
                swipes.current.sort((a, b) => b - a);
                let difference = swipes.current[0] - swipes.current[1]
                if (difference > minDifference && swipes.current[1] > 5) flipCard(0.5)
                swipes.current[0] = 0
                swipes.current[1] = 0
            }}
            onMouseMove={cardMouseMove}
            onMouseLeave={(e) => {
                let currentTarget = e.currentTarget
                setTimeout(() => {
                    currentTarget.children[0].classList.add('animation')
                    setTimeoutId(setTimeout(() => {
                        setXperspective(0)
                        setYperspective(0)
                        setTimeout(() => {
                            currentTarget.children[0].classList.remove('animation')
                        }, 50);
                    }, 1000));
                }, 2);
            }}>
            <div className={`content-reactic ${currentFace == 0 ? "frontFace-reactic" : "backFace-reactic"}`}
                style={styles}
            >
                {currentFace == 0 ?
                    children && children[0] ? children[0] : ''
                    :
                    children && children[1] ? children[1] : ''
                }
            </div>
        </div>
    )

    /**
     * 
     * @param {*} seconds 
     * @param {*} direction true = flip from left to right, false = flip from left to right
     */
    function flipCard(seconds) {
        let extraTime = 150 //ms
        const cardElem = card.current;
        if (!animationPerforming) {
            animationPerforming = true
            let currentTarget = cardElem
            currentTarget.style.animation = `reactic-cards-flipLeftSide ${seconds}s forwards linear`;
            setTimeout(() => {
                setXperspective(0)
                setYperspective(0)
                currentFace == 0 ? setCurrentFace(1) : setCurrentFace(0)
                setTimeout(() => {
                    currentTarget.style.animation = `reactic-cards-flipRightSide ${seconds}s forwards linear`;
                }, extraTime)
                setTimeout(() => {
                    animationPerforming = false
                }, seconds * 1000 + extraTime);
            }, seconds * 1000);
        }
    }
    function cardMouseMove(e) {
        if (!animationPerforming && bodyRect.width > 680) {
            let currentTarget = e.currentTarget
            const rect = e.currentTarget.getBoundingClientRect();
            clearTimeout(timeoutId);
            let widhtHalf = rect.width / 2
            let heightHalf = rect.height / 2
            let mouseX = e.clientX - rect.left;
            let mouseY = e.clientY - rect.top;
            let degrees = 0;
            /**
             * X axis
             */
            degrees = conf.maxDeg * (1 - (mouseX / widhtHalf));
            degrees = !sink === true ? degrees : -degrees
            setXperspective(degrees * perspectiveLevel + 'deg')
            /**
             * Y axis
             */
            degrees = -conf.maxDeg * (1 - (mouseY / heightHalf));
            degrees = !sink === true ? degrees : -degrees
            setYperspective(degrees * perspectiveLevel + 'deg')
            setTimeout(() => {

                currentTarget.children[0].classList.remove('animation')
            }, 1);
        }
    }

})
export default Card