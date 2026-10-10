import {RadioButtonField} from "mfront-ui";
import type {RadioButtonGroupOption} from "mmcore-ui";
import {GraduationCap, School, Wrench} from "lucide-react";

const divisionOptions: RadioButtonGroupOption[] = [
    {label: "School", value: "School", subtitle: "Primary & Secondary", icon: School},
    {label: "Vocational", value: "Vocational", subtitle: "Technical Education", icon: Wrench},
    {label: "College", value: "College", subtitle: "Higher Secondary", icon: GraduationCap}
];

const attendanceOptions: RadioButtonGroupOption[] = [
    {label: "Present", value: "Present", selectedColor: "#10b981"},
    {label: "Absent", value: "Absent", selectedColor: "#f43f5e"},
    {label: "Late", value: "Late", selectedColor: "#f59e0b"},
    {label: "Leave", value: "Leave", selectedColor: "#0ea5e9"}
];

export default function ExampleRadioButtonPage(){
    return (
        <>
            <RadioButtonField
                size={"small"}
                options={attendanceOptions}
                name={"example"}
            />

            <div className={"mt-3"}/>

            <RadioButtonField
                variant={"cards"}
                size={"small"}
                options={divisionOptions}
                name={"example"}
            />

            <div className={"mt-3"}/>

            <RadioButtonField
                variant={"status"}
                size={"small"}
                options={attendanceOptions}
                name={"example"}
            />


        </>
    )
}