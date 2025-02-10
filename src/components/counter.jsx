import React from "react";
import CountUp from "react-countup";

const CounterSection = () => {
    return (
        <section className="py-5 bg-light">
            <div className="container-fluid text-center">
                <div className="row">
                    {/* Counter 1 */}
                    <div className="col-md-3">
                        <h2 className="text-primary">
                            <CountUp start={0} end={150} duration={3} />+
                        </h2>
                        <p>Projects Completed</p>
                    </div>

                    {/* Counter 2 */}
                    <div className="col-md-3">
                        <h2 className="text-success">
                            <CountUp start={0} end={200} duration={3} />+
                        </h2>
                        <p>Happy Clients</p>
                    </div>

                    {/* Counter 3 */}
                    <div className="col-md-3">
                        <h2 className="text-danger">
                            <CountUp start={0} end={10} duration={3} />+
                        </h2>
                        <p>Years of Experience</p>
                    </div>

                    {/* Counter 4 */}
                    <div className="col-md-3">
                        <h2 className="text-warning">
                            <CountUp start={0} end={50} duration={3} />+
                        </h2>
                        <p>Team Members</p>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default CounterSection;
