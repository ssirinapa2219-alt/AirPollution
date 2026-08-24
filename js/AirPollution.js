// ========================================
// ข้อมูล PM2.5
// ========================================

const data = [
    {
        year: 2010,
        pm2_5: 35
    },
    {
        year: 2012,
        pm2_5: 40
    },
    {
        year: 2014,
        pm2_5: 42
    },
    {
        year: 2016,
        pm2_5: 38
    },
    {
        year: 2018,
        pm2_5: 37
    },
    {
        year: 2020,
        pm2_5: 30
    }
];


// ========================================
// ขนาดกราฟ
// ========================================

const width = 900;
const height = 500;

const margin = {
    top: 40,
    right: 40,
    bottom: 70,
    left: 70
};

const chartWidth =
    width - margin.left - margin.right;

const chartHeight =
    height - margin.top - margin.bottom;


// ========================================
// สร้าง SVG
// ========================================

const svg = d3
    .select("#pollutionChart")

    .attr(
        "viewBox",
        `0 0 ${width} ${height}`
    )

    .attr(
        "preserveAspectRatio",
        "xMidYMid meet"
    );


// ========================================
// สร้างพื้นที่กราฟ
// ========================================

const chart = svg
    .append("g")

    .attr(
        "transform",
        `translate(${margin.left}, ${margin.top})`
    );


// ========================================
// X Scale
// ========================================

const x = d3
    .scaleLinear()

    .domain([
        2010,
        2020
    ])

    .range([
        0,
        chartWidth
    ]);


// ========================================
// Y Scale
// ========================================

const y = d3
    .scaleLinear()

    .domain([
        0,
        50
    ])

    .range([
        chartHeight,
        0
    ]);


// ========================================
// Grid แนวนอน
// ========================================

chart
    .append("g")

    .attr(
        "class",
        "grid"
    )

    .call(
        d3
            .axisLeft(y)

            .tickSize(
                -chartWidth
            )

            .tickFormat("")
    );


// ========================================
// X Axis
// ========================================

chart
    .append("g")

    .attr(
        "class",
        "axis"
    )

    .attr(
        "transform",
        `translate(0, ${chartHeight})`
    )

    .call(
        d3
            .axisBottom(x)

            .ticks(6)

            .tickFormat(
                d3.format("d")
            )
    );


// ========================================
// Y Axis
// ========================================

chart
    .append("g")

    .attr(
        "class",
        "axis"
    )

    .call(
        d3.axisLeft(y)
    );


// ========================================
// สร้างเส้นกราฟ
// ========================================

const line = d3
    .line()

    .x(function(d) {
        return x(d.year);
    })

    .y(function(d) {
        return y(d.pm2_5);
    })

    .curve(
        d3.curveMonotoneX
    );


// ========================================
// วาดเส้น
// ========================================

chart
    .append("path")

    .datum(data)

    .attr(
        "class",
        "line"
    )

    .attr(
        "d",
        line
    );


// ========================================
// สร้างจุดข้อมูล
// ========================================

chart
    .selectAll(".point")

    .data(data)

    .enter()

    .append("circle")

    .attr(
        "class",
        "point"
    )

    .attr(
        "cx",
        function(d) {
            return x(d.year);
        }
    )

    .attr(
        "cy",
        function(d) {
            return y(d.pm2_5);
        }
    )

    .attr(
        "r",
        7
    );


// ========================================
// แสดงค่าบนจุด
// ========================================

chart
    .selectAll(".value-label")

    .data(data)

    .enter()

    .append("text")

    .attr(
        "class",
        "value-label"
    )

    .attr(
        "x",
        function(d) {
            return x(d.year);
        }
    )

    .attr(
        "y",
        function(d) {
            return y(d.pm2_5) - 15;
        }
    )

    .attr(
        "text-anchor",
        "middle"
    )

    .text(
        function(d) {
            return d.pm2_5;
        }
    );


// ========================================
// ชื่อแกน X
// ========================================

chart
    .append("text")

    .attr(
        "class",
        "axis-label"
    )

    .attr(
        "x",
        chartWidth / 2
    )

    .attr(
        "y",
        chartHeight + 50
    )

    .attr(
        "text-anchor",
        "middle"
    )

    .text("Year");


// ========================================
// ชื่อแกน Y
// ========================================

chart
    .append("text")

    .attr(
        "class",
        "axis-label"
    )

    .attr(
        "transform",
        "rotate(-90)"
    )

    .attr(
        "x",
        -chartHeight / 2
    )

    .attr(
        "y",
        -45
    )

    .attr(
        "text-anchor",
        "middle"
    )

    .text("PM2.5");
