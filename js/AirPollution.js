// อ่านข้อมูลจาก CSV
d3.csv("data.csv").then(function(data) {

    // แปลงข้อมูลจาก CSV จาก String เป็น Number
    data.forEach(function(d) {
        d.year = +d.year;
        d.pm2_5 = +d.pm2_5;
    });

    console.log(data);


    // =========================
    // ขนาดกราฟ
    // =========================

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


    // =========================
    // SVG
    // =========================

    const svg = d3
        .select("#chart")
        .append("svg")
        .attr(
            "viewBox",
            `0 0 ${width} ${height}`
        );


    const chart = svg
        .append("g")
        .attr(
            "transform",
            `translate(${margin.left},${margin.top})`
        );


    // =========================
    // X Scale
    // =========================

    const x = d3
        .scaleLinear()
        .domain(
            d3.extent(data, d => d.year)
        )
        .range([
            0,
            chartWidth
        ]);


    // =========================
    // Y Scale
    // =========================

    const y = d3
        .scaleLinear()
        .domain([
            0,
            d3.max(data, d => d.pm2_5) + 5
        ])
        .range([
            chartHeight,
            0
        ]);


    // =========================
    // Grid
    // =========================

    chart
        .append("g")
        .attr("class", "grid")
        .call(
            d3
                .axisLeft(y)
                .tickSize(-chartWidth)
                .tickFormat("")
        );


    // =========================
    // X Axis
    // =========================

    chart
        .append("g")
        .attr("class", "axis")
        .attr(
            "transform",
            `translate(0,${chartHeight})`
        )
        .call(
            d3
                .axisBottom(x)
                .ticks(6)
                .tickFormat(d3.format("d"))
        );


    // =========================
    // Y Axis
    // =========================

    chart
        .append("g")
        .attr("class", "axis")
        .call(
            d3.axisLeft(y)
        );


    // =========================
    // Line
    // =========================

    const line = d3
        .line()
        .x(d => x(d.year))
        .y(d => y(d.pm2_5))
        .curve(d3.curveMonotoneX);


    // =========================
    // วาดเส้น
    // =========================

    chart
        .append("path")
        .datum(data)
        .attr(
            "class",
            "pollution-line"
        )
        .attr(
            "d",
            line
        );


    // =========================
    // จุดข้อมูล
    // =========================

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
            d => x(d.year)
        )
        .attr(
            "cy",
            d => y(d.pm2_5)
        )
        .attr(
            "r",
            7
        );


    // =========================
    // ตัวเลข
    // =========================

    chart
        .selectAll(".value")
        .data(data)
        .enter()
        .append("text")
        .attr(
            "class",
            "value"
        )
        .attr(
            "x",
            d => x(d.year)
        )
        .attr(
            "y",
            d => y(d.pm2_5) - 15
        )
        .attr(
            "text-anchor",
            "middle"
        )
        .text(
            d => d.pm2_5
        );


    // =========================
    // ชื่อแกน X
    // =========================

    chart
        .append("text")
        .attr(
            "class",
            "axis-title"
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


    // =========================
    // ชื่อแกน Y
    // =========================

    chart
        .append("text")
        .attr(
            "class",
            "axis-title"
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

});
