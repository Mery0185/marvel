

const Spinner = () => {
    return (
        <div
            style={{
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                width: "100%",
                minHeight: "20vh"
            }}
        >
            <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 100 100"
                preserveAspectRatio="xMidYMid"
                width="200"
                height="200"
                style={{
                    shapeRendering: "auto",
                    display: "block",
                    background: "transparent"
                }}
            >
                <g>
                    {[...Array(12)].map((_, i) => (
                        <g key={i} transform={`rotate(${i * 30} 50 50)`}>
                            <rect
                                x="47"
                                y="24"
                                rx="3"
                                ry="6"
                                width="6"
                                height="12"
                                fill="#fe718d"
                            >
                                <animate
                                    attributeName="opacity"
                                    values="1;0"
                                    keyTimes="0;1"
                                    dur="1s"
                                    begin={`${-((11 - i) / 12)}s`}
                                    repeatCount="indefinite"
                                />
                            </rect>
                        </g>
                    ))}
                </g>
            </svg>
        </div>
    );
};

export default Spinner;
