import {
    Button,
    Card,
    CardBody,
    CardFooter,
    CardHeader,
    CardSubTitle,
    CardTitle,
    FieldGenerator,
    useFieldEngine
} from "mfront-ui";
import {FileMimeTypes, type RadioButtonGroupOption, type WebFieldGroupProps, WebFieldSpec} from "mmcore-ui";
import {AtSign, Eye, EyeOff, GraduationCap, Phone, School, Search, Wrench} from "lucide-react";
import {type UINode, useRef} from "mfront";

export const countryOptions = [
    {label: "Bangladesh", value: "BD"},
    {label: "Pakistan", value: "PK"},
    {label: "India", value: "IN"},
    {label: "United States", value: "US"},
    {label: "United Kingdom", value: "GB"},
    {label: "Canada", value: "CA"},
    {label: "Australia", value: "AU"},
    {label: "Germany", value: "DE"},
    {label: "France", value: "FR"},
    {label: "Japan", value: "JP"},
    {label: "China", value: "CN"},
    {label: "South Korea", value: "KR"},
    {label: "Turkey", value: "TR"},
    {label: "Russia", value: "RU"},
    {label: "Saudi Arabia", value: "SA"},
    {label: "United Arab Emirates", value: "AE"},
];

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


export default function FieldGeneratorInputView() {
    const engine = useFieldEngine()
    const hidePassword = useRef(false)

    const togglePassword = () => {
        let spec = engine.getSpec<WebFieldGroupProps>("password")
        if (!spec) {
            return
        }

        if (hidePassword.current) {
            spec.type = "text"
            hidePassword.current = false
        } else {
            spec.type = "password"
            hidePassword.current = true
        }
        spec.endOrBottomItems = getPasswordIcon()
        engine.updateInputFieldSpec(spec, true)
    }

    const getPasswordIcon = () => {
        let passwordIcon: UINode =  <Eye/>
        if (hidePassword.current) {
            passwordIcon =  <EyeOff/>
        }
        return [{itemType: "node", content: (<Button onClick={togglePassword} variant={"ghost"} size={"iconSm"}>{passwordIcon}</Button>)}]
    }

    engine.registerFields((spec: WebFieldSpec) => {
        spec.text({name: "name", label: "Name", required: false, colSpan: 4, errorText: "Please enter your name"})
        spec.text({name: "fatherName", label: "Father name", colSpan: 4})
        spec.text({
            name: "motherName",
            label: "Mother name",
            required: false,
            colSpan: 4,
            errorText: "Please enter your mother name",
        })

        spec.text({
            name: "password",
            label: "Custom Password",
            required: false,
            colSpan: 4,
            errorText: "Please enter your password",
            endOrBottomItems: getPasswordIcon()
        })

        spec.password({
            name: "systemPassword",
            label: "System Password",
            required: false,
            colSpan: 4,
            errorText: "Please enter your password",
        })

        spec.email({
            name: "email",
            label: "Email Address",
            required: false,
            colSpan: 4,
            errorText: "Please enter your email",
            startOrTopItems: [
                {itemType: "node", content: <AtSign/>},
            ]
        })

        spec.text({
            name: "phone",
            label: "Phone Number",
            colSpan: 4,
            startOrTopItems: [
                {itemType: "node", content: <Phone/>},
            ]
        })

        spec.text({
            name: "search",
            label: "Search",
            colSpan: 4,
            startOrTopItems: [
                {itemType: "node", content:  <Search />},
            ]
        })


        spec.text({
            name: "website",
            label: "Website",
            colSpan: 4,
            startOrTopItems: [{itemType: "text", content: "https://www."}],
            endOrBottomItems: [{itemType: "text", content: ".com"}]
        })

        spec.select({
            placeholder: "Select country",
            label: "Select country",
            name: "country",
            options: countryOptions,
            labelKey: "label",
            valueKey: "value",
            colSpan: 3,
            required: false,
            errorText: "Please select country",
        })

        spec.switch({label: "Switch Input", name: "switchInput", colSpan: 3})

        spec.number({
            name: "age",
            label: "Age",
            colSpan: 3,
            required: false,
            errorText: "Please enter your age",
            step: "any"
        })

        spec.checkbox({label: "Checkbox Input", name: "checkboxInput", colSpan: 12})

        spec.date({
            name: "date",
            label: "Date",
            colSpan: 2,
            required: false,
            errorText: "Please select date",
        })

        spec.radioButton({
            size: "small",
            name: "attendance",
            label: "Attendance",
            colSpan: 6,
            required: true,
            errorText: "Please select division",
            options: attendanceOptions
        })

        spec.radioButton({
            size: "small",
            name: "attendance2",
            label: "Attendance 2",
            variant: "status",
            colSpan: 6,
            required: true,
            errorText: "Please select division",
            options: attendanceOptions
        })


        spec.radioButton({
            size: "small",
            name: "division",
            label: "Division",
            colSpan: 6,
            required: true,
            errorText: "Please select division",
            variant: "cards",
            options: divisionOptions
        })

        spec.radioButton({
            size: "small",
            name: "division2",
            label: "Division 2",
            colSpan: 6,
            required: true,
            errorText: "Please select division",
            variant: "stacked",
            options: divisionOptions
        })


        spec.file({
            name: "profile",
            label: "Profile",
            colSpan: 12,
            required: false,
            errorText: "Please upload your profile picture",
            // maxSize: 1024 * 1024 * 5,
            multiple: true,
            mimeType: FileMimeTypes.Image,
            acceptFileExtensions: ["jpg", "png", "jpeg"]
        })

        spec.file({
            name: "video",
            label: "Video",
            colSpan: 12,
            required: false,
            multiple: true,
            errorText: "Please upload your video",
            mimeType: FileMimeTypes.Video,
            acceptFileExtensions: ["mp4"]
        })



        spec.textarea({name: "address", label: "Address", colSpan: 12})
        return spec
    })

    const setErrors = () => {
        engine.setFieldErrors({
            age: "Please enter your age",
        })
    }

    return (
        <>
            <Card className={"mt-4 mb-4"}>
                <CardHeader>
                    <CardTitle>Field Generator Example</CardTitle>
                    <CardSubTitle>Fields are generated from definition</CardSubTitle>
                </CardHeader>
                <CardBody>
                    <FieldGenerator engine={engine} cols={12} gap={5}/>
                </CardBody>
                <CardFooter className={"flex justify-end gap-2"}>
                    <Button variant={"outline"} onClick={setErrors}>Set Errors</Button>
                    <Button variant={"outline"}>Cancel</Button>
                    <Button variant={"primary"} onClick={() => {
                        console.log(engine.validateRegisterFields())
                        console.log(engine.getFieldValues())
                    }}>Submit</Button>
                </CardFooter>
            </Card>
        </>
    )
}