async function fetchData(url) {
    const response = await fetch(url);
    const data = await response.json();

    if (data.error) {
        document.getElementById("chartdiv").innerHTML = "<p class='text-danger text-center'>fail to load graph data</p>";
        return;
    }
9
    return data
}

function minMaxNormalize(value, min, max) {
    return min === max
        ? 0.5
        : (value - min) / (max - min);
}

function handleErrorGraph(type, err) {
    console.error("fail to load " + type + " chart:", err);
    document.getElementById("chartdiv").innerHTML = "<p class='text-danger text-center'>Failed to load " + type + " chart</p>";
}
