import * as ss from "simple-statistics";
import isMissingValue from "../quality/isMissingValue.js";

const calculateStats=(values)=>{
   
       const numbers = values
        .filter(value => !isMissingValue(value))
        .map(Number)
        .filter(Number.isFinite)
        .sort((a, b) => a - b);
   
        if(numbers.length==0){
            return {
            count: 0,
            min: null,
            max: null,
            mean: null,
            median: null,
            Q1: null,
            Q3: null,
            IQR: null,
            variance: null,
            standardDeviation: null
        };
    
        }

const Q1 = ss.quantile(numbers, 0.25);
    const Q3 = ss.quantile(numbers, 0.75);

    return {
        count: numbers.length,
        min: ss.min(numbers),
        max: ss.max(numbers),
        mean: ss.mean(numbers),
        median: ss.median(numbers),
        Q1,
        Q3,
        IQR: ss.interquartileRange(numbers),
        variance: ss.variance(numbers),
        standardDeviation: ss.standardDeviation(numbers)
    };
};

export default calculateStats;