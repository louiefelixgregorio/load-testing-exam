/*
   Licensed to the Apache Software Foundation (ASF) under one or more
   contributor license agreements.  See the NOTICE file distributed with
   this work for additional information regarding copyright ownership.
   The ASF licenses this file to You under the Apache License, Version 2.0
   (the "License"); you may not use this file except in compliance with
   the License.  You may obtain a copy of the License at

       http://www.apache.org/licenses/LICENSE-2.0

   Unless required by applicable law or agreed to in writing, software
   distributed under the License is distributed on an "AS IS" BASIS,
   WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   See the License for the specific language governing permissions and
   limitations under the License.
*/
$(document).ready(function() {

    $(".click-title").mouseenter( function(    e){
        e.preventDefault();
        this.style.cursor="pointer";
    });
    $(".click-title").mousedown( function(event){
        event.preventDefault();
    });

    // Ugly code while this script is shared among several pages
    try{
        refreshHitsPerSecond(true);
    } catch(e){}
    try{
        refreshResponseTimeOverTime(true);
    } catch(e){}
    try{
        refreshResponseTimePercentiles();
    } catch(e){}
});


var responseTimePercentilesInfos = {
        data: {"result": {"minY": 239.0, "minX": 0.0, "maxY": 4813.0, "series": [{"data": [[0.0, 239.0], [0.1, 239.0], [0.2, 239.0], [0.3, 239.0], [0.4, 239.0], [0.5, 239.0], [0.6, 239.0], [0.7, 239.0], [0.8, 240.0], [0.9, 240.0], [1.0, 240.0], [1.1, 240.0], [1.2, 240.0], [1.3, 240.0], [1.4, 240.0], [1.5, 240.0], [1.6, 240.0], [1.7, 240.0], [1.8, 240.0], [1.9, 240.0], [2.0, 240.0], [2.1, 240.0], [2.2, 240.0], [2.3, 240.0], [2.4, 240.0], [2.5, 240.0], [2.6, 240.0], [2.7, 240.0], [2.8, 240.0], [2.9, 240.0], [3.0, 240.0], [3.1, 240.0], [3.2, 240.0], [3.3, 240.0], [3.4, 240.0], [3.5, 240.0], [3.6, 240.0], [3.7, 240.0], [3.8, 240.0], [3.9, 240.0], [4.0, 240.0], [4.1, 240.0], [4.2, 240.0], [4.3, 240.0], [4.4, 240.0], [4.5, 240.0], [4.6, 240.0], [4.7, 240.0], [4.8, 240.0], [4.9, 240.0], [5.0, 240.0], [5.1, 240.0], [5.2, 240.0], [5.3, 240.0], [5.4, 240.0], [5.5, 240.0], [5.6, 240.0], [5.7, 240.0], [5.8, 240.0], [5.9, 240.0], [6.0, 240.0], [6.1, 240.0], [6.2, 240.0], [6.3, 240.0], [6.4, 240.0], [6.5, 240.0], [6.6, 240.0], [6.7, 240.0], [6.8, 241.0], [6.9, 241.0], [7.0, 241.0], [7.1, 241.0], [7.2, 241.0], [7.3, 241.0], [7.4, 241.0], [7.5, 241.0], [7.6, 241.0], [7.7, 241.0], [7.8, 241.0], [7.9, 241.0], [8.0, 241.0], [8.1, 241.0], [8.2, 241.0], [8.3, 241.0], [8.4, 241.0], [8.5, 241.0], [8.6, 241.0], [8.7, 241.0], [8.8, 241.0], [8.9, 241.0], [9.0, 241.0], [9.1, 241.0], [9.2, 241.0], [9.3, 241.0], [9.4, 241.0], [9.5, 241.0], [9.6, 242.0], [9.7, 242.0], [9.8, 242.0], [9.9, 242.0], [10.0, 242.0], [10.1, 242.0], [10.2, 242.0], [10.3, 242.0], [10.4, 242.0], [10.5, 242.0], [10.6, 242.0], [10.7, 242.0], [10.8, 242.0], [10.9, 242.0], [11.0, 242.0], [11.1, 242.0], [11.2, 242.0], [11.3, 242.0], [11.4, 242.0], [11.5, 242.0], [11.6, 242.0], [11.7, 242.0], [11.8, 242.0], [11.9, 242.0], [12.0, 242.0], [12.1, 242.0], [12.2, 242.0], [12.3, 242.0], [12.4, 242.0], [12.5, 242.0], [12.6, 242.0], [12.7, 242.0], [12.8, 243.0], [12.9, 243.0], [13.0, 243.0], [13.1, 243.0], [13.2, 243.0], [13.3, 243.0], [13.4, 243.0], [13.5, 243.0], [13.6, 243.0], [13.7, 243.0], [13.8, 243.0], [13.9, 243.0], [14.0, 243.0], [14.1, 243.0], [14.2, 243.0], [14.3, 243.0], [14.4, 243.0], [14.5, 243.0], [14.6, 243.0], [14.7, 243.0], [14.8, 243.0], [14.9, 243.0], [15.0, 243.0], [15.1, 243.0], [15.2, 243.0], [15.3, 243.0], [15.4, 243.0], [15.5, 243.0], [15.6, 243.0], [15.7, 243.0], [15.8, 243.0], [15.9, 243.0], [16.0, 243.0], [16.1, 243.0], [16.2, 243.0], [16.3, 243.0], [16.4, 243.0], [16.5, 243.0], [16.6, 243.0], [16.7, 243.0], [16.8, 243.0], [16.9, 243.0], [17.0, 243.0], [17.1, 243.0], [17.2, 243.0], [17.3, 243.0], [17.4, 243.0], [17.5, 243.0], [17.6, 243.0], [17.7, 243.0], [17.8, 243.0], [17.9, 243.0], [18.0, 243.0], [18.1, 243.0], [18.2, 243.0], [18.3, 243.0], [18.4, 243.0], [18.5, 243.0], [18.6, 243.0], [18.7, 243.0], [18.8, 243.0], [18.9, 243.0], [19.0, 243.0], [19.1, 243.0], [19.2, 243.0], [19.3, 243.0], [19.4, 243.0], [19.5, 243.0], [19.6, 243.0], [19.7, 243.0], [19.8, 243.0], [19.9, 243.0], [20.0, 244.0], [20.1, 244.0], [20.2, 244.0], [20.3, 244.0], [20.4, 244.0], [20.5, 244.0], [20.6, 244.0], [20.7, 244.0], [20.8, 244.0], [20.9, 244.0], [21.0, 244.0], [21.1, 244.0], [21.2, 244.0], [21.3, 244.0], [21.4, 244.0], [21.5, 244.0], [21.6, 244.0], [21.7, 244.0], [21.8, 244.0], [21.9, 244.0], [22.0, 244.0], [22.1, 244.0], [22.2, 244.0], [22.3, 244.0], [22.4, 244.0], [22.5, 244.0], [22.6, 244.0], [22.7, 244.0], [22.8, 244.0], [22.9, 244.0], [23.0, 244.0], [23.1, 244.0], [23.2, 244.0], [23.3, 244.0], [23.4, 244.0], [23.5, 244.0], [23.6, 244.0], [23.7, 244.0], [23.8, 244.0], [23.9, 244.0], [24.0, 245.0], [24.1, 245.0], [24.2, 245.0], [24.3, 245.0], [24.4, 245.0], [24.5, 245.0], [24.6, 245.0], [24.7, 245.0], [24.8, 245.0], [24.9, 245.0], [25.0, 245.0], [25.1, 245.0], [25.2, 245.0], [25.3, 245.0], [25.4, 245.0], [25.5, 245.0], [25.6, 245.0], [25.7, 245.0], [25.8, 245.0], [25.9, 245.0], [26.0, 245.0], [26.1, 245.0], [26.2, 245.0], [26.3, 245.0], [26.4, 245.0], [26.5, 245.0], [26.6, 245.0], [26.7, 245.0], [26.8, 245.0], [26.9, 245.0], [27.0, 245.0], [27.1, 245.0], [27.2, 245.0], [27.3, 245.0], [27.4, 245.0], [27.5, 245.0], [27.6, 245.0], [27.7, 245.0], [27.8, 245.0], [27.9, 245.0], [28.0, 245.0], [28.1, 245.0], [28.2, 245.0], [28.3, 245.0], [28.4, 246.0], [28.5, 246.0], [28.6, 246.0], [28.7, 246.0], [28.8, 246.0], [28.9, 246.0], [29.0, 246.0], [29.1, 246.0], [29.2, 246.0], [29.3, 246.0], [29.4, 246.0], [29.5, 246.0], [29.6, 246.0], [29.7, 246.0], [29.8, 246.0], [29.9, 246.0], [30.0, 246.0], [30.1, 246.0], [30.2, 246.0], [30.3, 246.0], [30.4, 246.0], [30.5, 246.0], [30.6, 246.0], [30.7, 246.0], [30.8, 246.0], [30.9, 246.0], [31.0, 246.0], [31.1, 246.0], [31.2, 247.0], [31.3, 247.0], [31.4, 247.0], [31.5, 247.0], [31.6, 247.0], [31.7, 247.0], [31.8, 247.0], [31.9, 247.0], [32.0, 247.0], [32.1, 247.0], [32.2, 247.0], [32.3, 247.0], [32.4, 247.0], [32.5, 247.0], [32.6, 247.0], [32.7, 247.0], [32.8, 247.0], [32.9, 247.0], [33.0, 247.0], [33.1, 247.0], [33.2, 247.0], [33.3, 247.0], [33.4, 247.0], [33.5, 247.0], [33.6, 247.0], [33.7, 247.0], [33.8, 247.0], [33.9, 247.0], [34.0, 247.0], [34.1, 247.0], [34.2, 247.0], [34.3, 247.0], [34.4, 247.0], [34.5, 247.0], [34.6, 247.0], [34.7, 247.0], [34.8, 248.0], [34.9, 248.0], [35.0, 248.0], [35.1, 248.0], [35.2, 248.0], [35.3, 248.0], [35.4, 248.0], [35.5, 248.0], [35.6, 248.0], [35.7, 248.0], [35.8, 248.0], [35.9, 248.0], [36.0, 248.0], [36.1, 248.0], [36.2, 248.0], [36.3, 248.0], [36.4, 248.0], [36.5, 248.0], [36.6, 248.0], [36.7, 248.0], [36.8, 248.0], [36.9, 248.0], [37.0, 248.0], [37.1, 248.0], [37.2, 248.0], [37.3, 248.0], [37.4, 248.0], [37.5, 248.0], [37.6, 248.0], [37.7, 248.0], [37.8, 248.0], [37.9, 248.0], [38.0, 249.0], [38.1, 249.0], [38.2, 249.0], [38.3, 249.0], [38.4, 249.0], [38.5, 249.0], [38.6, 249.0], [38.7, 249.0], [38.8, 250.0], [38.9, 250.0], [39.0, 250.0], [39.1, 250.0], [39.2, 250.0], [39.3, 250.0], [39.4, 250.0], [39.5, 250.0], [39.6, 250.0], [39.7, 250.0], [39.8, 250.0], [39.9, 250.0], [40.0, 251.0], [40.1, 251.0], [40.2, 251.0], [40.3, 251.0], [40.4, 251.0], [40.5, 251.0], [40.6, 251.0], [40.7, 251.0], [40.8, 252.0], [40.9, 252.0], [41.0, 252.0], [41.1, 252.0], [41.2, 253.0], [41.3, 253.0], [41.4, 253.0], [41.5, 253.0], [41.6, 254.0], [41.7, 254.0], [41.8, 254.0], [41.9, 254.0], [42.0, 256.0], [42.1, 256.0], [42.2, 256.0], [42.3, 256.0], [42.4, 257.0], [42.5, 257.0], [42.6, 257.0], [42.7, 257.0], [42.8, 258.0], [42.9, 258.0], [43.0, 258.0], [43.1, 258.0], [43.2, 259.0], [43.3, 259.0], [43.4, 259.0], [43.5, 259.0], [43.6, 260.0], [43.7, 260.0], [43.8, 260.0], [43.9, 260.0], [44.0, 261.0], [44.1, 261.0], [44.2, 261.0], [44.3, 261.0], [44.4, 263.0], [44.5, 263.0], [44.6, 263.0], [44.7, 263.0], [44.8, 265.0], [44.9, 265.0], [45.0, 265.0], [45.1, 265.0], [45.2, 265.0], [45.3, 265.0], [45.4, 265.0], [45.5, 265.0], [45.6, 267.0], [45.7, 267.0], [45.8, 267.0], [45.9, 267.0], [46.0, 268.0], [46.1, 268.0], [46.2, 268.0], [46.3, 268.0], [46.4, 272.0], [46.5, 272.0], [46.6, 272.0], [46.7, 272.0], [46.8, 273.0], [46.9, 273.0], [47.0, 273.0], [47.1, 273.0], [47.2, 276.0], [47.3, 276.0], [47.4, 276.0], [47.5, 276.0], [47.6, 277.0], [47.7, 277.0], [47.8, 277.0], [47.9, 277.0], [48.0, 280.0], [48.1, 280.0], [48.2, 280.0], [48.3, 280.0], [48.4, 283.0], [48.5, 283.0], [48.6, 283.0], [48.7, 283.0], [48.8, 286.0], [48.9, 286.0], [49.0, 286.0], [49.1, 286.0], [49.2, 288.0], [49.3, 288.0], [49.4, 288.0], [49.5, 288.0], [49.6, 289.0], [49.7, 289.0], [49.8, 289.0], [49.9, 289.0], [50.0, 290.0], [50.1, 290.0], [50.2, 290.0], [50.3, 290.0], [50.4, 291.0], [50.5, 291.0], [50.6, 291.0], [50.7, 291.0], [50.8, 294.0], [50.9, 294.0], [51.0, 294.0], [51.1, 294.0], [51.2, 306.0], [51.3, 306.0], [51.4, 306.0], [51.5, 306.0], [51.6, 310.0], [51.7, 310.0], [51.8, 310.0], [51.9, 310.0], [52.0, 314.0], [52.1, 314.0], [52.2, 314.0], [52.3, 314.0], [52.4, 316.0], [52.5, 316.0], [52.6, 316.0], [52.7, 316.0], [52.8, 317.0], [52.9, 317.0], [53.0, 317.0], [53.1, 317.0], [53.2, 328.0], [53.3, 328.0], [53.4, 328.0], [53.5, 328.0], [53.6, 329.0], [53.7, 329.0], [53.8, 329.0], [53.9, 329.0], [54.0, 331.0], [54.1, 331.0], [54.2, 331.0], [54.3, 331.0], [54.4, 331.0], [54.5, 331.0], [54.6, 331.0], [54.7, 331.0], [54.8, 343.0], [54.9, 343.0], [55.0, 343.0], [55.1, 343.0], [55.2, 347.0], [55.3, 347.0], [55.4, 347.0], [55.5, 347.0], [55.6, 348.0], [55.7, 348.0], [55.8, 348.0], [55.9, 348.0], [56.0, 352.0], [56.1, 352.0], [56.2, 352.0], [56.3, 352.0], [56.4, 355.0], [56.5, 355.0], [56.6, 355.0], [56.7, 355.0], [56.8, 362.0], [56.9, 362.0], [57.0, 362.0], [57.1, 362.0], [57.2, 364.0], [57.3, 364.0], [57.4, 364.0], [57.5, 364.0], [57.6, 382.0], [57.7, 382.0], [57.8, 382.0], [57.9, 382.0], [58.0, 387.0], [58.1, 387.0], [58.2, 387.0], [58.3, 387.0], [58.4, 387.0], [58.5, 387.0], [58.6, 387.0], [58.7, 387.0], [58.8, 391.0], [58.9, 391.0], [59.0, 391.0], [59.1, 391.0], [59.2, 400.0], [59.3, 400.0], [59.4, 400.0], [59.5, 400.0], [59.6, 410.0], [59.7, 410.0], [59.8, 410.0], [59.9, 410.0], [60.0, 413.0], [60.1, 413.0], [60.2, 413.0], [60.3, 413.0], [60.4, 413.0], [60.5, 413.0], [60.6, 413.0], [60.7, 413.0], [60.8, 415.0], [60.9, 415.0], [61.0, 415.0], [61.1, 415.0], [61.2, 420.0], [61.3, 420.0], [61.4, 420.0], [61.5, 420.0], [61.6, 430.0], [61.7, 430.0], [61.8, 430.0], [61.9, 430.0], [62.0, 438.0], [62.1, 438.0], [62.2, 438.0], [62.3, 438.0], [62.4, 453.0], [62.5, 453.0], [62.6, 453.0], [62.7, 453.0], [62.8, 454.0], [62.9, 454.0], [63.0, 454.0], [63.1, 454.0], [63.2, 463.0], [63.3, 463.0], [63.4, 463.0], [63.5, 463.0], [63.6, 470.0], [63.7, 470.0], [63.8, 470.0], [63.9, 470.0], [64.0, 475.0], [64.1, 475.0], [64.2, 475.0], [64.3, 475.0], [64.4, 477.0], [64.5, 477.0], [64.6, 477.0], [64.7, 477.0], [64.8, 477.0], [64.9, 477.0], [65.0, 477.0], [65.1, 477.0], [65.2, 483.0], [65.3, 483.0], [65.4, 483.0], [65.5, 483.0], [65.6, 484.0], [65.7, 484.0], [65.8, 484.0], [65.9, 484.0], [66.0, 489.0], [66.1, 489.0], [66.2, 489.0], [66.3, 489.0], [66.4, 492.0], [66.5, 492.0], [66.6, 492.0], [66.7, 492.0], [66.8, 509.0], [66.9, 509.0], [67.0, 509.0], [67.1, 509.0], [67.2, 512.0], [67.3, 512.0], [67.4, 512.0], [67.5, 512.0], [67.6, 517.0], [67.7, 517.0], [67.8, 517.0], [67.9, 517.0], [68.0, 521.0], [68.1, 521.0], [68.2, 521.0], [68.3, 521.0], [68.4, 534.0], [68.5, 534.0], [68.6, 534.0], [68.7, 534.0], [68.8, 538.0], [68.9, 538.0], [69.0, 538.0], [69.1, 538.0], [69.2, 545.0], [69.3, 545.0], [69.4, 545.0], [69.5, 545.0], [69.6, 557.0], [69.7, 557.0], [69.8, 557.0], [69.9, 557.0], [70.0, 576.0], [70.1, 576.0], [70.2, 576.0], [70.3, 576.0], [70.4, 588.0], [70.5, 588.0], [70.6, 588.0], [70.7, 588.0], [70.8, 637.0], [70.9, 637.0], [71.0, 637.0], [71.1, 637.0], [71.2, 642.0], [71.3, 642.0], [71.4, 642.0], [71.5, 642.0], [71.6, 642.0], [71.7, 653.0], [71.8, 653.0], [71.9, 653.0], [72.0, 653.0], [72.1, 655.0], [72.2, 655.0], [72.3, 655.0], [72.4, 655.0], [72.5, 662.0], [72.6, 662.0], [72.7, 662.0], [72.8, 662.0], [72.9, 691.0], [73.0, 691.0], [73.1, 691.0], [73.2, 691.0], [73.3, 711.0], [73.4, 711.0], [73.5, 711.0], [73.6, 711.0], [73.7, 716.0], [73.8, 716.0], [73.9, 716.0], [74.0, 716.0], [74.1, 728.0], [74.2, 728.0], [74.3, 728.0], [74.4, 728.0], [74.5, 734.0], [74.6, 734.0], [74.7, 734.0], [74.8, 734.0], [74.9, 739.0], [75.0, 739.0], [75.1, 739.0], [75.2, 739.0], [75.3, 767.0], [75.4, 767.0], [75.5, 767.0], [75.6, 767.0], [75.7, 772.0], [75.8, 772.0], [75.9, 772.0], [76.0, 772.0], [76.1, 804.0], [76.2, 804.0], [76.3, 804.0], [76.4, 804.0], [76.5, 809.0], [76.6, 809.0], [76.7, 809.0], [76.8, 809.0], [76.9, 820.0], [77.0, 820.0], [77.1, 820.0], [77.2, 820.0], [77.3, 837.0], [77.4, 837.0], [77.5, 837.0], [77.6, 837.0], [77.7, 851.0], [77.8, 851.0], [77.9, 851.0], [78.0, 851.0], [78.1, 851.0], [78.2, 851.0], [78.3, 851.0], [78.4, 851.0], [78.5, 936.0], [78.6, 936.0], [78.7, 936.0], [78.8, 936.0], [78.9, 1014.0], [79.0, 1014.0], [79.1, 1014.0], [79.2, 1014.0], [79.3, 1035.0], [79.4, 1035.0], [79.5, 1035.0], [79.6, 1035.0], [79.7, 1191.0], [79.8, 1191.0], [79.9, 1191.0], [80.0, 1191.0], [80.1, 1951.0], [80.2, 1951.0], [80.3, 1951.0], [80.4, 1951.0], [80.5, 1964.0], [80.6, 1964.0], [80.7, 1964.0], [80.8, 1964.0], [80.9, 1964.0], [81.0, 1964.0], [81.1, 1964.0], [81.2, 1964.0], [81.3, 1965.0], [81.4, 1965.0], [81.5, 1965.0], [81.6, 1965.0], [81.7, 1967.0], [81.8, 1967.0], [81.9, 1967.0], [82.0, 1967.0], [82.1, 1969.0], [82.2, 1969.0], [82.3, 1969.0], [82.4, 1969.0], [82.5, 1969.0], [82.6, 1969.0], [82.7, 1969.0], [82.8, 1969.0], [82.9, 1972.0], [83.0, 1972.0], [83.1, 1972.0], [83.2, 1972.0], [83.3, 1977.0], [83.4, 1977.0], [83.5, 1977.0], [83.6, 1977.0], [83.7, 1978.0], [83.8, 1978.0], [83.9, 1978.0], [84.0, 1978.0], [84.1, 1978.0], [84.2, 1978.0], [84.3, 1978.0], [84.4, 1978.0], [84.5, 1978.0], [84.6, 1978.0], [84.7, 1978.0], [84.8, 1978.0], [84.9, 1988.0], [85.0, 1988.0], [85.1, 1988.0], [85.2, 1988.0], [85.3, 1993.0], [85.4, 1993.0], [85.5, 1993.0], [85.6, 1993.0], [85.7, 1995.0], [85.8, 1995.0], [85.9, 1995.0], [86.0, 1995.0], [86.1, 1995.0], [86.2, 1995.0], [86.3, 1995.0], [86.4, 1995.0], [86.5, 2004.0], [86.6, 2004.0], [86.7, 2004.0], [86.8, 2004.0], [86.9, 2025.0], [87.0, 2025.0], [87.1, 2025.0], [87.2, 2025.0], [87.3, 2029.0], [87.4, 2029.0], [87.5, 2029.0], [87.6, 2029.0], [87.7, 2041.0], [87.8, 2041.0], [87.9, 2041.0], [88.0, 2041.0], [88.1, 2054.0], [88.2, 2054.0], [88.3, 2054.0], [88.4, 2054.0], [88.5, 2055.0], [88.6, 2055.0], [88.7, 2055.0], [88.8, 2055.0], [88.9, 2072.0], [89.0, 2072.0], [89.1, 2072.0], [89.2, 2072.0], [89.3, 2077.0], [89.4, 2077.0], [89.5, 2077.0], [89.6, 2077.0], [89.7, 2085.0], [89.8, 2085.0], [89.9, 2085.0], [90.0, 2085.0], [90.1, 2100.0], [90.2, 2100.0], [90.3, 2100.0], [90.4, 2100.0], [90.5, 2126.0], [90.6, 2126.0], [90.7, 2126.0], [90.8, 2126.0], [90.9, 2150.0], [91.0, 2150.0], [91.1, 2150.0], [91.2, 2150.0], [91.3, 2192.0], [91.4, 2192.0], [91.5, 2192.0], [91.6, 2192.0], [91.7, 2232.0], [91.8, 2232.0], [91.9, 2232.0], [92.0, 2232.0], [92.1, 2274.0], [92.2, 2274.0], [92.3, 2274.0], [92.4, 2274.0], [92.5, 2346.0], [92.6, 2346.0], [92.7, 2346.0], [92.8, 2346.0], [92.9, 2351.0], [93.0, 2351.0], [93.1, 2351.0], [93.2, 2351.0], [93.3, 2406.0], [93.4, 2406.0], [93.5, 2406.0], [93.6, 2406.0], [93.7, 2413.0], [93.8, 2413.0], [93.9, 2413.0], [94.0, 2413.0], [94.1, 2592.0], [94.2, 2592.0], [94.3, 2592.0], [94.4, 2592.0], [94.5, 2599.0], [94.6, 2599.0], [94.7, 2599.0], [94.8, 2599.0], [94.9, 2701.0], [95.0, 2701.0], [95.1, 2701.0], [95.2, 2701.0], [95.3, 2857.0], [95.4, 2857.0], [95.5, 2857.0], [95.6, 2857.0], [95.7, 3349.0], [95.8, 3349.0], [95.9, 3349.0], [96.0, 3349.0], [96.1, 3365.0], [96.2, 3365.0], [96.3, 3365.0], [96.4, 3365.0], [96.5, 3378.0], [96.6, 3378.0], [96.7, 3378.0], [96.8, 3378.0], [96.9, 3393.0], [97.0, 3393.0], [97.1, 3393.0], [97.2, 3393.0], [97.3, 3407.0], [97.4, 3407.0], [97.5, 3407.0], [97.6, 3407.0], [97.7, 3489.0], [97.8, 3489.0], [97.9, 3489.0], [98.0, 3489.0], [98.1, 3499.0], [98.2, 3499.0], [98.3, 3499.0], [98.4, 3499.0], [98.5, 3549.0], [98.6, 3549.0], [98.7, 3549.0], [98.8, 3549.0], [98.9, 3613.0], [99.0, 3613.0], [99.1, 3613.0], [99.2, 3613.0], [99.3, 3698.0], [99.4, 3698.0], [99.5, 3698.0], [99.6, 3698.0], [99.7, 4813.0], [99.8, 4813.0], [99.9, 4813.0], [100.0, 4813.0]], "isOverall": false, "label": "HTTP GET Request", "isController": false}], "supportsControllersDiscrimination": true, "maxX": 100.0, "title": "Response Time Percentiles"}},
        getOptions: function() {
            return {
                series: {
                    points: { show: false }
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendResponseTimePercentiles'
                },
                xaxis: {
                    tickDecimals: 1,
                    axisLabel: "Percentiles",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Percentile value in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : %x.2 percentile was %y ms"
                },
                selection: { mode: "xy" },
            };
        },
        createGraph: function() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesResponseTimePercentiles"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotResponseTimesPercentiles"), dataset, options);
            // setup overview
            $.plot($("#overviewResponseTimesPercentiles"), dataset, prepareOverviewOptions(options));
        }
};

/**
 * @param elementId Id of element where we display message
 */
function setEmptyGraph(elementId) {
    $(function() {
        $(elementId).text("No graph series with filter="+seriesFilter);
    });
}

// Response times percentiles
function refreshResponseTimePercentiles() {
    var infos = responseTimePercentilesInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyResponseTimePercentiles");
        return;
    }
    if (isGraph($("#flotResponseTimesPercentiles"))){
        infos.createGraph();
    } else {
        var choiceContainer = $("#choicesResponseTimePercentiles");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotResponseTimesPercentiles", "#overviewResponseTimesPercentiles");
        $('#bodyResponseTimePercentiles .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
}

var responseTimeDistributionInfos = {
        data: {"result": {"minY": 1.0, "minX": 200.0, "maxY": 128.0, "series": [{"data": [[2100.0, 4.0], [2200.0, 2.0], [2300.0, 2.0], [2400.0, 2.0], [600.0, 6.0], [2500.0, 2.0], [2700.0, 1.0], [700.0, 7.0], [2800.0, 1.0], [200.0, 128.0], [800.0, 6.0], [3300.0, 4.0], [3400.0, 3.0], [3500.0, 1.0], [3600.0, 2.0], [900.0, 1.0], [1000.0, 2.0], [1100.0, 1.0], [300.0, 20.0], [4800.0, 1.0], [400.0, 19.0], [1900.0, 16.0], [2000.0, 9.0], [500.0, 10.0]], "isOverall": false, "label": "HTTP GET Request", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 100, "maxX": 4800.0, "title": "Response Time Distribution"}},
        getOptions: function() {
            var granularity = this.data.result.granularity;
            return {
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendResponseTimeDistribution'
                },
                xaxis:{
                    axisLabel: "Response times in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of responses",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                bars : {
                    show: true,
                    barWidth: this.data.result.granularity
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: function(label, xval, yval, flotItem){
                        return yval + " responses for " + label + " were between " + xval + " and " + (xval + granularity) + " ms";
                    }
                }
            };
        },
        createGraph: function() {
            var data = this.data;
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotResponseTimeDistribution"), prepareData(data.result.series, $("#choicesResponseTimeDistribution")), options);
        }

};

// Response time distribution
function refreshResponseTimeDistribution() {
    var infos = responseTimeDistributionInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyResponseTimeDistribution");
        return;
    }
    if (isGraph($("#flotResponseTimeDistribution"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesResponseTimeDistribution");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        $('#footerResponseTimeDistribution .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};


var syntheticResponseTimeDistributionInfos = {
        data: {"result": {"minY": 1.0, "minX": 0.0, "ticks": [[0, "Requests having \nresponse time <= 500ms"], [1, "Requests having \nresponse time > 500ms and <= 1,500ms"], [2, "Requests having \nresponse time > 1,500ms"], [3, "Requests in error"]], "maxY": 166.0, "series": [{"data": [[0.0, 166.0]], "color": "#9ACD32", "isOverall": false, "label": "Requests having \nresponse time <= 500ms", "isController": false}, {"data": [[1.0, 33.0]], "color": "yellow", "isOverall": false, "label": "Requests having \nresponse time > 500ms and <= 1,500ms", "isController": false}, {"data": [[2.0, 50.0]], "color": "orange", "isOverall": false, "label": "Requests having \nresponse time > 1,500ms", "isController": false}, {"data": [[3.0, 1.0]], "color": "#FF6347", "isOverall": false, "label": "Requests in error", "isController": false}], "supportsControllersDiscrimination": false, "maxX": 3.0, "title": "Synthetic Response Times Distribution"}},
        getOptions: function() {
            return {
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendSyntheticResponseTimeDistribution'
                },
                xaxis:{
                    axisLabel: "Response times ranges",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                    tickLength:0,
                    min:-0.5,
                    max:3.5
                },
                yaxis: {
                    axisLabel: "Number of responses",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                bars : {
                    show: true,
                    align: "center",
                    barWidth: 0.25,
                    fill:.75
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: function(label, xval, yval, flotItem){
                        return yval + " " + label;
                    }
                }
            };
        },
        createGraph: function() {
            var data = this.data;
            var options = this.getOptions();
            prepareOptions(options, data);
            options.xaxis.ticks = data.result.ticks;
            $.plot($("#flotSyntheticResponseTimeDistribution"), prepareData(data.result.series, $("#choicesSyntheticResponseTimeDistribution")), options);
        }

};

// Response time distribution
function refreshSyntheticResponseTimeDistribution() {
    var infos = syntheticResponseTimeDistributionInfos;
    prepareSeries(infos.data, true);
    if (isGraph($("#flotSyntheticResponseTimeDistribution"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesSyntheticResponseTimeDistribution");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        $('#footerSyntheticResponseTimeDistribution .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var activeThreadsOverTimeInfos = {
        data: {"result": {"minY": 37.46399999999999, "minX": 1.77339174E12, "maxY": 37.46399999999999, "series": [{"data": [[1.77339174E12, 37.46399999999999]], "isOverall": false, "label": "ThreadGroup", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.77339174E12, "title": "Active Threads Over Time"}},
        getOptions: function() {
            return {
                series: {
                    stack: true,
                    lines: {
                        show: true,
                        fill: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of active threads",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                legend: {
                    noColumns: 6,
                    show: true,
                    container: '#legendActiveThreadsOverTime'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                selection: {
                    mode: 'xy'
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : At %x there were %y active threads"
                }
            };
        },
        createGraph: function() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesActiveThreadsOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotActiveThreadsOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewActiveThreadsOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Active Threads Over Time
function refreshActiveThreadsOverTime(fixTimestamps) {
    var infos = activeThreadsOverTimeInfos;
    prepareSeries(infos.data);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 28800000);
    }
    if(isGraph($("#flotActiveThreadsOverTime"))) {
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesActiveThreadsOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotActiveThreadsOverTime", "#overviewActiveThreadsOverTime");
        $('#footerActiveThreadsOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var timeVsThreadsInfos = {
        data: {"result": {"minY": 239.0, "minX": 1.0, "maxY": 2346.2, "series": [{"data": [[33.0, 246.0], [32.0, 2240.2], [2.0, 691.0], [35.0, 245.0], [34.0, 387.0], [37.0, 239.0], [36.0, 245.5], [38.0, 389.5], [40.0, 365.2], [42.0, 346.75], [45.0, 260.0], [44.0, 489.3333333333333], [47.0, 244.66666666666666], [46.0, 440.0], [49.0, 328.07692307692304], [48.0, 257.0], [3.0, 391.75], [50.0, 930.9736842105265], [4.0, 242.0], [5.0, 728.0], [6.0, 243.0], [7.0, 557.0], [8.0, 1922.0], [9.0, 520.3333333333334], [10.0, 241.0], [11.0, 240.0], [12.0, 282.3333333333333], [13.0, 247.0], [14.0, 715.5], [15.0, 314.75], [16.0, 359.5], [1.0, 242.0], [17.0, 435.8333333333333], [18.0, 485.33333333333337], [19.0, 342.5], [20.0, 363.5], [21.0, 560.0], [22.0, 648.3076923076923], [23.0, 240.0], [24.0, 286.0], [25.0, 890.0], [26.0, 242.0], [27.0, 2346.2], [28.0, 243.0], [29.0, 515.0], [30.0, 252.0], [31.0, 1642.2]], "isOverall": false, "label": "HTTP GET Request", "isController": false}, {"data": [[37.46399999999999, 775.8839999999999]], "isOverall": false, "label": "HTTP GET Request-Aggregated", "isController": false}], "supportsControllersDiscrimination": true, "maxX": 50.0, "title": "Time VS Threads"}},
        getOptions: function() {
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    axisLabel: "Number of active threads",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Average response times in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                legend: { noColumns: 2,show: true, container: '#legendTimeVsThreads' },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s: At %x.2 active threads, Average response time was %y.2 ms"
                }
            };
        },
        createGraph: function() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesTimeVsThreads"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotTimesVsThreads"), dataset, options);
            // setup overview
            $.plot($("#overviewTimesVsThreads"), dataset, prepareOverviewOptions(options));
        }
};

// Time vs threads
function refreshTimeVsThreads(){
    var infos = timeVsThreadsInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyTimeVsThreads");
        return;
    }
    if(isGraph($("#flotTimesVsThreads"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesTimeVsThreads");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotTimesVsThreads", "#overviewTimesVsThreads");
        $('#footerTimeVsThreads .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var bytesThroughputOverTimeInfos = {
        data : {"result": {"minY": 537.7666666666667, "minX": 1.77339174E12, "maxY": 2200.5, "series": [{"data": [[1.77339174E12, 2200.5]], "isOverall": false, "label": "Bytes received per second", "isController": false}, {"data": [[1.77339174E12, 537.7666666666667]], "isOverall": false, "label": "Bytes sent per second", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.77339174E12, "title": "Bytes Throughput Over Time"}},
        getOptions : function(){
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity) ,
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Bytes / sec",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendBytesThroughputOverTime'
                },
                selection: {
                    mode: "xy"
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s at %x was %y"
                }
            };
        },
        createGraph : function() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesBytesThroughputOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotBytesThroughputOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewBytesThroughputOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Bytes throughput Over Time
function refreshBytesThroughputOverTime(fixTimestamps) {
    var infos = bytesThroughputOverTimeInfos;
    prepareSeries(infos.data);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 28800000);
    }
    if(isGraph($("#flotBytesThroughputOverTime"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesBytesThroughputOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotBytesThroughputOverTime", "#overviewBytesThroughputOverTime");
        $('#footerBytesThroughputOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
}

var responseTimesOverTimeInfos = {
        data: {"result": {"minY": 775.8839999999999, "minX": 1.77339174E12, "maxY": 775.8839999999999, "series": [{"data": [[1.77339174E12, 775.8839999999999]], "isOverall": false, "label": "HTTP GET Request", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.77339174E12, "title": "Response Time Over Time"}},
        getOptions: function(){
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Average response time in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendResponseTimesOverTime'
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : at %x Average response time was %y ms"
                }
            };
        },
        createGraph: function() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesResponseTimesOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotResponseTimesOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewResponseTimesOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Response Times Over Time
function refreshResponseTimeOverTime(fixTimestamps) {
    var infos = responseTimesOverTimeInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyResponseTimeOverTime");
        return;
    }
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 28800000);
    }
    if(isGraph($("#flotResponseTimesOverTime"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesResponseTimesOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotResponseTimesOverTime", "#overviewResponseTimesOverTime");
        $('#footerResponseTimesOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var latenciesOverTimeInfos = {
        data: {"result": {"minY": 775.8320000000003, "minX": 1.77339174E12, "maxY": 775.8320000000003, "series": [{"data": [[1.77339174E12, 775.8320000000003]], "isOverall": false, "label": "HTTP GET Request", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.77339174E12, "title": "Latencies Over Time"}},
        getOptions: function() {
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Average response latencies in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendLatenciesOverTime'
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : at %x Average latency was %y ms"
                }
            };
        },
        createGraph: function () {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesLatenciesOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotLatenciesOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewLatenciesOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Latencies Over Time
function refreshLatenciesOverTime(fixTimestamps) {
    var infos = latenciesOverTimeInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyLatenciesOverTime");
        return;
    }
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 28800000);
    }
    if(isGraph($("#flotLatenciesOverTime"))) {
        infos.createGraph();
    }else {
        var choiceContainer = $("#choicesLatenciesOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotLatenciesOverTime", "#overviewLatenciesOverTime");
        $('#footerLatenciesOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var connectTimeOverTimeInfos = {
        data: {"result": {"minY": 422.4239999999997, "minX": 1.77339174E12, "maxY": 422.4239999999997, "series": [{"data": [[1.77339174E12, 422.4239999999997]], "isOverall": false, "label": "HTTP GET Request", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.77339174E12, "title": "Connect Time Over Time"}},
        getOptions: function() {
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getConnectTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Average Connect Time in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendConnectTimeOverTime'
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : at %x Average connect time was %y ms"
                }
            };
        },
        createGraph: function () {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesConnectTimeOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotConnectTimeOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewConnectTimeOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Connect Time Over Time
function refreshConnectTimeOverTime(fixTimestamps) {
    var infos = connectTimeOverTimeInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyConnectTimeOverTime");
        return;
    }
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 28800000);
    }
    if(isGraph($("#flotConnectTimeOverTime"))) {
        infos.createGraph();
    }else {
        var choiceContainer = $("#choicesConnectTimeOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotConnectTimeOverTime", "#overviewConnectTimeOverTime");
        $('#footerConnectTimeOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var responseTimePercentilesOverTimeInfos = {
        data: {"result": {"minY": 239.0, "minX": 1.77339174E12, "maxY": 4813.0, "series": [{"data": [[1.77339174E12, 4813.0]], "isOverall": false, "label": "Max", "isController": false}, {"data": [[1.77339174E12, 239.0]], "isOverall": false, "label": "Min", "isController": false}, {"data": [[1.77339174E12, 2100.0]], "isOverall": false, "label": "90th percentile", "isController": false}, {"data": [[1.77339174E12, 3655.5]], "isOverall": false, "label": "99th percentile", "isController": false}, {"data": [[1.77339174E12, 290.0]], "isOverall": false, "label": "Median", "isController": false}, {"data": [[1.77339174E12, 2779.0]], "isOverall": false, "label": "95th percentile", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.77339174E12, "title": "Response Time Percentiles Over Time (successful requests only)"}},
        getOptions: function() {
            return {
                series: {
                    lines: {
                        show: true,
                        fill: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Response Time in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendResponseTimePercentilesOverTime'
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : at %x Response time was %y ms"
                }
            };
        },
        createGraph: function () {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesResponseTimePercentilesOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotResponseTimePercentilesOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewResponseTimePercentilesOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Response Time Percentiles Over Time
function refreshResponseTimePercentilesOverTime(fixTimestamps) {
    var infos = responseTimePercentilesOverTimeInfos;
    prepareSeries(infos.data);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 28800000);
    }
    if(isGraph($("#flotResponseTimePercentilesOverTime"))) {
        infos.createGraph();
    }else {
        var choiceContainer = $("#choicesResponseTimePercentilesOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotResponseTimePercentilesOverTime", "#overviewResponseTimePercentilesOverTime");
        $('#footerResponseTimePercentilesOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};


var responseTimeVsRequestInfos = {
    data: {"result": {"minY": 243.0, "minX": 4.0, "maxY": 1974.5, "series": [{"data": [[4.0, 299.0], [68.0, 343.0], [46.0, 1974.5], [23.0, 249.0], [109.0, 258.0]], "isOverall": false, "label": "Successes", "isController": false}, {"data": [[68.0, 243.0]], "isOverall": false, "label": "Failures", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 1000, "maxX": 109.0, "title": "Response Time Vs Request"}},
    getOptions: function() {
        return {
            series: {
                lines: {
                    show: false
                },
                points: {
                    show: true
                }
            },
            xaxis: {
                axisLabel: "Global number of requests per second",
                axisLabelUseCanvas: true,
                axisLabelFontSizePixels: 12,
                axisLabelFontFamily: 'Verdana, Arial',
                axisLabelPadding: 20,
            },
            yaxis: {
                axisLabel: "Median Response Time in ms",
                axisLabelUseCanvas: true,
                axisLabelFontSizePixels: 12,
                axisLabelFontFamily: 'Verdana, Arial',
                axisLabelPadding: 20,
            },
            legend: {
                noColumns: 2,
                show: true,
                container: '#legendResponseTimeVsRequest'
            },
            selection: {
                mode: 'xy'
            },
            grid: {
                hoverable: true // IMPORTANT! this is needed for tooltip to work
            },
            tooltip: true,
            tooltipOpts: {
                content: "%s : Median response time at %x req/s was %y ms"
            },
            colors: ["#9ACD32", "#FF6347"]
        };
    },
    createGraph: function () {
        var data = this.data;
        var dataset = prepareData(data.result.series, $("#choicesResponseTimeVsRequest"));
        var options = this.getOptions();
        prepareOptions(options, data);
        $.plot($("#flotResponseTimeVsRequest"), dataset, options);
        // setup overview
        $.plot($("#overviewResponseTimeVsRequest"), dataset, prepareOverviewOptions(options));

    }
};

// Response Time vs Request
function refreshResponseTimeVsRequest() {
    var infos = responseTimeVsRequestInfos;
    prepareSeries(infos.data);
    if (isGraph($("#flotResponseTimeVsRequest"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesResponseTimeVsRequest");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotResponseTimeVsRequest", "#overviewResponseTimeVsRequest");
        $('#footerResponseRimeVsRequest .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};


var latenciesVsRequestInfos = {
    data: {"result": {"minY": 243.0, "minX": 4.0, "maxY": 1974.5, "series": [{"data": [[4.0, 299.0], [68.0, 343.0], [46.0, 1974.5], [23.0, 249.0], [109.0, 257.0]], "isOverall": false, "label": "Successes", "isController": false}, {"data": [[68.0, 243.0]], "isOverall": false, "label": "Failures", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 1000, "maxX": 109.0, "title": "Latencies Vs Request"}},
    getOptions: function() {
        return{
            series: {
                lines: {
                    show: false
                },
                points: {
                    show: true
                }
            },
            xaxis: {
                axisLabel: "Global number of requests per second",
                axisLabelUseCanvas: true,
                axisLabelFontSizePixels: 12,
                axisLabelFontFamily: 'Verdana, Arial',
                axisLabelPadding: 20,
            },
            yaxis: {
                axisLabel: "Median Latency in ms",
                axisLabelUseCanvas: true,
                axisLabelFontSizePixels: 12,
                axisLabelFontFamily: 'Verdana, Arial',
                axisLabelPadding: 20,
            },
            legend: { noColumns: 2,show: true, container: '#legendLatencyVsRequest' },
            selection: {
                mode: 'xy'
            },
            grid: {
                hoverable: true // IMPORTANT! this is needed for tooltip to work
            },
            tooltip: true,
            tooltipOpts: {
                content: "%s : Median Latency time at %x req/s was %y ms"
            },
            colors: ["#9ACD32", "#FF6347"]
        };
    },
    createGraph: function () {
        var data = this.data;
        var dataset = prepareData(data.result.series, $("#choicesLatencyVsRequest"));
        var options = this.getOptions();
        prepareOptions(options, data);
        $.plot($("#flotLatenciesVsRequest"), dataset, options);
        // setup overview
        $.plot($("#overviewLatenciesVsRequest"), dataset, prepareOverviewOptions(options));
    }
};

// Latencies vs Request
function refreshLatenciesVsRequest() {
        var infos = latenciesVsRequestInfos;
        prepareSeries(infos.data);
        if(isGraph($("#flotLatenciesVsRequest"))){
            infos.createGraph();
        }else{
            var choiceContainer = $("#choicesLatencyVsRequest");
            createLegend(choiceContainer, infos);
            infos.createGraph();
            setGraphZoomable("#flotLatenciesVsRequest", "#overviewLatenciesVsRequest");
            $('#footerLatenciesVsRequest .legendColorBox > div').each(function(i){
                $(this).clone().prependTo(choiceContainer.find("li").eq(i));
            });
        }
};

var hitsPerSecondInfos = {
        data: {"result": {"minY": 4.166666666666667, "minX": 1.77339174E12, "maxY": 4.166666666666667, "series": [{"data": [[1.77339174E12, 4.166666666666667]], "isOverall": false, "label": "hitsPerSecond", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.77339174E12, "title": "Hits Per Second"}},
        getOptions: function() {
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of hits / sec",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: "#legendHitsPerSecond"
                },
                selection: {
                    mode : 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s at %x was %y.2 hits/sec"
                }
            };
        },
        createGraph: function createGraph() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesHitsPerSecond"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotHitsPerSecond"), dataset, options);
            // setup overview
            $.plot($("#overviewHitsPerSecond"), dataset, prepareOverviewOptions(options));
        }
};

// Hits per second
function refreshHitsPerSecond(fixTimestamps) {
    var infos = hitsPerSecondInfos;
    prepareSeries(infos.data);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 28800000);
    }
    if (isGraph($("#flotHitsPerSecond"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesHitsPerSecond");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotHitsPerSecond", "#overviewHitsPerSecond");
        $('#footerHitsPerSecond .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
}

var codesPerSecondInfos = {
        data: {"result": {"minY": 0.016666666666666666, "minX": 1.77339174E12, "maxY": 4.15, "series": [{"data": [[1.77339174E12, 4.15]], "isOverall": false, "label": "200", "isController": false}, {"data": [[1.77339174E12, 0.016666666666666666]], "isOverall": false, "label": "502", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.77339174E12, "title": "Codes Per Second"}},
        getOptions: function(){
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of responses / sec",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: "#legendCodesPerSecond"
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "Number of Response Codes %s at %x was %y.2 responses / sec"
                }
            };
        },
    createGraph: function() {
        var data = this.data;
        var dataset = prepareData(data.result.series, $("#choicesCodesPerSecond"));
        var options = this.getOptions();
        prepareOptions(options, data);
        $.plot($("#flotCodesPerSecond"), dataset, options);
        // setup overview
        $.plot($("#overviewCodesPerSecond"), dataset, prepareOverviewOptions(options));
    }
};

// Codes per second
function refreshCodesPerSecond(fixTimestamps) {
    var infos = codesPerSecondInfos;
    prepareSeries(infos.data);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 28800000);
    }
    if(isGraph($("#flotCodesPerSecond"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesCodesPerSecond");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotCodesPerSecond", "#overviewCodesPerSecond");
        $('#footerCodesPerSecond .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var transactionsPerSecondInfos = {
        data: {"result": {"minY": 0.016666666666666666, "minX": 1.77339174E12, "maxY": 4.15, "series": [{"data": [[1.77339174E12, 4.15]], "isOverall": false, "label": "HTTP GET Request-success", "isController": false}, {"data": [[1.77339174E12, 0.016666666666666666]], "isOverall": false, "label": "HTTP GET Request-failure", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.77339174E12, "title": "Transactions Per Second"}},
        getOptions: function(){
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of transactions / sec",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: "#legendTransactionsPerSecond"
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s at %x was %y transactions / sec"
                }
            };
        },
    createGraph: function () {
        var data = this.data;
        var dataset = prepareData(data.result.series, $("#choicesTransactionsPerSecond"));
        var options = this.getOptions();
        prepareOptions(options, data);
        $.plot($("#flotTransactionsPerSecond"), dataset, options);
        // setup overview
        $.plot($("#overviewTransactionsPerSecond"), dataset, prepareOverviewOptions(options));
    }
};

// Transactions per second
function refreshTransactionsPerSecond(fixTimestamps) {
    var infos = transactionsPerSecondInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyTransactionsPerSecond");
        return;
    }
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 28800000);
    }
    if(isGraph($("#flotTransactionsPerSecond"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesTransactionsPerSecond");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotTransactionsPerSecond", "#overviewTransactionsPerSecond");
        $('#footerTransactionsPerSecond .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var totalTPSInfos = {
        data: {"result": {"minY": 0.016666666666666666, "minX": 1.77339174E12, "maxY": 4.15, "series": [{"data": [[1.77339174E12, 4.15]], "isOverall": false, "label": "Transaction-success", "isController": false}, {"data": [[1.77339174E12, 0.016666666666666666]], "isOverall": false, "label": "Transaction-failure", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.77339174E12, "title": "Total Transactions Per Second"}},
        getOptions: function(){
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of transactions / sec",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: "#legendTotalTPS"
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s at %x was %y transactions / sec"
                },
                colors: ["#9ACD32", "#FF6347"]
            };
        },
    createGraph: function () {
        var data = this.data;
        var dataset = prepareData(data.result.series, $("#choicesTotalTPS"));
        var options = this.getOptions();
        prepareOptions(options, data);
        $.plot($("#flotTotalTPS"), dataset, options);
        // setup overview
        $.plot($("#overviewTotalTPS"), dataset, prepareOverviewOptions(options));
    }
};

// Total Transactions per second
function refreshTotalTPS(fixTimestamps) {
    var infos = totalTPSInfos;
    // We want to ignore seriesFilter
    prepareSeries(infos.data, false, true);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 28800000);
    }
    if(isGraph($("#flotTotalTPS"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesTotalTPS");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotTotalTPS", "#overviewTotalTPS");
        $('#footerTotalTPS .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

// Collapse the graph matching the specified DOM element depending the collapsed
// status
function collapse(elem, collapsed){
    if(collapsed){
        $(elem).parent().find(".fa-chevron-up").removeClass("fa-chevron-up").addClass("fa-chevron-down");
    } else {
        $(elem).parent().find(".fa-chevron-down").removeClass("fa-chevron-down").addClass("fa-chevron-up");
        if (elem.id == "bodyBytesThroughputOverTime") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshBytesThroughputOverTime(true);
            }
            document.location.href="#bytesThroughputOverTime";
        } else if (elem.id == "bodyLatenciesOverTime") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshLatenciesOverTime(true);
            }
            document.location.href="#latenciesOverTime";
        } else if (elem.id == "bodyCustomGraph") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshCustomGraph(true);
            }
            document.location.href="#responseCustomGraph";
        } else if (elem.id == "bodyConnectTimeOverTime") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshConnectTimeOverTime(true);
            }
            document.location.href="#connectTimeOverTime";
        } else if (elem.id == "bodyResponseTimePercentilesOverTime") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshResponseTimePercentilesOverTime(true);
            }
            document.location.href="#responseTimePercentilesOverTime";
        } else if (elem.id == "bodyResponseTimeDistribution") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshResponseTimeDistribution();
            }
            document.location.href="#responseTimeDistribution" ;
        } else if (elem.id == "bodySyntheticResponseTimeDistribution") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshSyntheticResponseTimeDistribution();
            }
            document.location.href="#syntheticResponseTimeDistribution" ;
        } else if (elem.id == "bodyActiveThreadsOverTime") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshActiveThreadsOverTime(true);
            }
            document.location.href="#activeThreadsOverTime";
        } else if (elem.id == "bodyTimeVsThreads") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshTimeVsThreads();
            }
            document.location.href="#timeVsThreads" ;
        } else if (elem.id == "bodyCodesPerSecond") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshCodesPerSecond(true);
            }
            document.location.href="#codesPerSecond";
        } else if (elem.id == "bodyTransactionsPerSecond") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshTransactionsPerSecond(true);
            }
            document.location.href="#transactionsPerSecond";
        } else if (elem.id == "bodyTotalTPS") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshTotalTPS(true);
            }
            document.location.href="#totalTPS";
        } else if (elem.id == "bodyResponseTimeVsRequest") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshResponseTimeVsRequest();
            }
            document.location.href="#responseTimeVsRequest";
        } else if (elem.id == "bodyLatenciesVsRequest") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshLatenciesVsRequest();
            }
            document.location.href="#latencyVsRequest";
        }
    }
}

/*
 * Activates or deactivates all series of the specified graph (represented by id parameter)
 * depending on checked argument.
 */
function toggleAll(id, checked){
    var placeholder = document.getElementById(id);

    var cases = $(placeholder).find(':checkbox');
    cases.prop('checked', checked);
    $(cases).parent().children().children().toggleClass("legend-disabled", !checked);

    var choiceContainer;
    if ( id == "choicesBytesThroughputOverTime"){
        choiceContainer = $("#choicesBytesThroughputOverTime");
        refreshBytesThroughputOverTime(false);
    } else if(id == "choicesResponseTimesOverTime"){
        choiceContainer = $("#choicesResponseTimesOverTime");
        refreshResponseTimeOverTime(false);
    }else if(id == "choicesResponseCustomGraph"){
        choiceContainer = $("#choicesResponseCustomGraph");
        refreshCustomGraph(false);
    } else if ( id == "choicesLatenciesOverTime"){
        choiceContainer = $("#choicesLatenciesOverTime");
        refreshLatenciesOverTime(false);
    } else if ( id == "choicesConnectTimeOverTime"){
        choiceContainer = $("#choicesConnectTimeOverTime");
        refreshConnectTimeOverTime(false);
    } else if ( id == "choicesResponseTimePercentilesOverTime"){
        choiceContainer = $("#choicesResponseTimePercentilesOverTime");
        refreshResponseTimePercentilesOverTime(false);
    } else if ( id == "choicesResponseTimePercentiles"){
        choiceContainer = $("#choicesResponseTimePercentiles");
        refreshResponseTimePercentiles();
    } else if(id == "choicesActiveThreadsOverTime"){
        choiceContainer = $("#choicesActiveThreadsOverTime");
        refreshActiveThreadsOverTime(false);
    } else if ( id == "choicesTimeVsThreads"){
        choiceContainer = $("#choicesTimeVsThreads");
        refreshTimeVsThreads();
    } else if ( id == "choicesSyntheticResponseTimeDistribution"){
        choiceContainer = $("#choicesSyntheticResponseTimeDistribution");
        refreshSyntheticResponseTimeDistribution();
    } else if ( id == "choicesResponseTimeDistribution"){
        choiceContainer = $("#choicesResponseTimeDistribution");
        refreshResponseTimeDistribution();
    } else if ( id == "choicesHitsPerSecond"){
        choiceContainer = $("#choicesHitsPerSecond");
        refreshHitsPerSecond(false);
    } else if(id == "choicesCodesPerSecond"){
        choiceContainer = $("#choicesCodesPerSecond");
        refreshCodesPerSecond(false);
    } else if ( id == "choicesTransactionsPerSecond"){
        choiceContainer = $("#choicesTransactionsPerSecond");
        refreshTransactionsPerSecond(false);
    } else if ( id == "choicesTotalTPS"){
        choiceContainer = $("#choicesTotalTPS");
        refreshTotalTPS(false);
    } else if ( id == "choicesResponseTimeVsRequest"){
        choiceContainer = $("#choicesResponseTimeVsRequest");
        refreshResponseTimeVsRequest();
    } else if ( id == "choicesLatencyVsRequest"){
        choiceContainer = $("#choicesLatencyVsRequest");
        refreshLatenciesVsRequest();
    }
    var color = checked ? "black" : "#818181";
    if(choiceContainer != null) {
        choiceContainer.find("label").each(function(){
            this.style.color = color;
        });
    }
}

