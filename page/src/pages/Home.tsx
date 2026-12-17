import { ParallaxBanner } from "react-scroll-parallax";
import cls from "./Home.module.scss";
import { Element } from 'react-scroll'
import { Badge, Button, Card, Grid, Heading, IconButton, Link, Text, Tooltip } from "@radix-ui/themes";
import { PiCodeDuotone, PiDiscordLogoDuotone, PiEnvelopeDuotone, PiFacebookLogoDuotone, PiGithubLogoDuotone, PiInfoDuotone, PiMagicWandDuotone, PiPhoneCallDuotone } from "react-icons/pi";
import type { accentColors } from "@radix-ui/themes/src/props/color.prop.js";

import Kronii from "./../assets/images/kronii.png";
import Bard4Free from "./../assets/projects/bard4free.png";
import MyAnamel from "./../assets/projects/myanamel.png";
import tsIcon from "./../assets/icons/ts.svg";
import jsIcon from "./../assets/icons/js.svg";
import nodeJSIcon from "./../assets/icons/node-js.svg";
import reactIcon from "./../assets/icons/react.svg";
import csIcon from "./../assets/icons/cs.svg";
import goIcon from "./../assets/icons/go.svg";
import java from "./../assets/icons/java.svg";
import pyIcon from "./../assets/icons/py.svg";

const ListSocial = [
    {
        name: "Discord",
        icon: <PiDiscordLogoDuotone size={25} />,
        url: "https://discord.com/users/674619549286662152"
    },
    {
        name: "GitHub",
        icon: <PiGithubLogoDuotone size={25} />,
        url: "https://github.com/AmayaKuro"
    },
    {
        name: "Facebook",
        icon: <PiFacebookLogoDuotone size={25} />,
        url: "https://www.facebook.com/VHTuanKiet/"
    },
    {
        name: "Email",
        icon: <PiEnvelopeDuotone size={25} />,
        url: "mailto:me@amayakuro.com"
    }
];

const List = [
    {
        image: MyAnamel,
        name: "MyAnamel",
        type: "Personal Project",
        description: "A full-stack media app with a Next.js frontend and an Express API backed by MongoDB. It supports follows, view tracking, and recommendations.",
        tech: [
            "TypeScript",
            "Express",
            "MongoDB",
            "Next.js"
        ],
        buttons: [
            {
                name: "GitHub",
                url: "https://github.com/AmayaKuro/MyAnamel"
            }
        ]
    },
    {
        image: Bard4Free,
        name: "Bard4Free",
        type: "Personal Project",
        description: "An earlier chatbot experiment with a Next.js frontend and a Django backend.",
        tech: [
            "Next.js",
            "Django"
        ],
        buttons: [
            {
                name: "GitHub",
                url: "https://github.com/AmayaKuro/Bard4Free"
            }
        ]
    }
];

const skills: {
    name: string,
    icon: string,
    description: string,
    color: typeof accentColors[number],
    textColor: string
}[] = [
        {
            name: "TypeScript",
            icon: tsIcon,
            description: "Used in my web projects and this portfolio.",
            color: "blue",
            textColor: "#007acc"
        },
        {
            name: "JavaScript",
            icon: jsIcon,
            description: "Web application development.",
            color: "yellow",
            textColor: "#f7df1e"
        },
        {
            name: "Node.js",
            icon: nodeJSIcon,
            description: "Express APIs and full-stack web projects.",
            color: "green",
            textColor: "#3c873a"
        },

        {
            name: "C#",
            icon: csIcon,
            description: ".NET services, device telemetry, and background jobs.",
            color: "purple",
            textColor: "#a179dc"
        },
        {
            name: "Python",
            icon: pyIcon,
            description: "Personal projects and web development practice.",
            color: "cyan",
            textColor: "#306998"
        },
        {
            name: "Go",
            icon: goIcon,
            description: "Learning through personal practice.",
            color: "cyan",
            textColor: "#00add8"
        },
        {
            name: "React",
            icon: reactIcon,
            description: "Web interfaces, including this portfolio.",
            color: "indigo",
            textColor: "#61dafb"
        },
        {
            name: "Java",
            icon: java,
            description: "Coursework and programming practice.",
            color: "orange",
            textColor: "#ed8b00"
        }
    ]

export default function PageHome() {
    return (
        <div className={cls.HomePage}>
            <Element name="home" className={cls.Main}>
                <ParallaxBanner
                    layers={[{ image: Kronii, speed: -40, className: cls.BannerInner }]}
                    className={cls.Banner}
                />
                <div className={cls.Info}>
                    <Heading className={cls.Hello} size="6">
                        Hi, I'm Amaya Kuro
                    </Heading>
                    <Text size="2" color="gray">
                        Backend engineer working with .NET, messaging, and data workflows
                    </Text>
                </div>
            </Element>
            <Element name="about-me" className={cls.Section}>
                <div className={cls.Heading}>
                    <IconButton className={cls.Icons} size="4" variant="surface">
                        <PiInfoDuotone size={25} />
                    </IconButton>
                    <div className={cls.Inf}>
                        <Heading style={{ "--text-color": "#e2d1d4" } as React.CSSProperties} className={"PrettyTitle"} size="4">
                            about me
                        </Heading>
                        <Text size="1" color="gray">
                            Work and projects
                        </Text>
                    </div>
                </div>
                <div className={cls.BodyAbout}>
                    <div className={cls.Content}>
                        <Text size="2" color="gray">
                            At Amazing Tech, I built .NET services for sensor ingestion and device management with MQTT and RabbitMQ. I also implemented webhooks to notify downstream systems when farm settings changed.
                        </Text>
                        <br /><br />
                        <Text size="2" color="gray">
                            For my FPT University capstone, I built quality assessment workflows and background PDF extraction for the Systematic Review Support System (SRSS). I also automated Docker builds and Kubernetes deployments with GitHub Actions. <Link href="https://github.com/AmayaKuro/SystematicReviewSupportSystem.Web">View the SRSS frontend source.</Link>
                        </Text>
                    </div>
                </div>
            </Element>
            <Element name="my-skills" className={cls.Section}>
                <div className={cls.Heading}>
                    <IconButton className={cls.Icons} size="4" variant="surface">
                        <PiMagicWandDuotone size={25} />
                    </IconButton>
                    <div className={cls.Inf}>
                        <Heading style={{ "--text-color": "#e2d1d4" } as React.CSSProperties} className={"PrettyTitle"} size="4">
                            my skills
                        </Heading>
                        <Text size="1" color="gray">
                            Tools used in work, coursework, and personal projects
                        </Text>
                    </div>
                </div>
                <Grid columns={{
                    initial: "1",
                    md: "3",
                    sm: "2",
                    xs: "1"
                }} gap={{
                    initial: "1",
                    md: "3",
                    sm: "2",
                    xs: "1"
                }} width="auto">
                    {skills.map((skill, index) => (
                        <Card variant="surface" key={index} className={cls.TechCard}>
                            <IconButton size="4" color={skill.color} variant="soft">
                                <img src={skill.icon} alt={skill.name} className={cls.TechLogo} />
                            </IconButton>
                            <div>
                                <Heading style={{ "--text-color": skill.textColor } as React.CSSProperties} className={"PrettyTitle"} size="4">
                                    {skill.name}
                                </Heading>
                                <Text style={{ marginTop: '0.2rem' }} as="div" color="gray" size="1">
                                    {skill.description}
                                </Text>
                            </div>
                        </Card>
                    ))}
                </Grid>
            </Element>
            <Element name="my-projects" className={cls.Section}>
                <div className={cls.Heading}>
                    <IconButton className={cls.Icons} size="4" variant="surface">
                        <PiCodeDuotone size={25} />
                    </IconButton>
                    <div className={cls.Inf}>
                        <Heading style={{ "--text-color": "#e2d1d4" } as React.CSSProperties} className={"PrettyTitle"} size="4">
                            my projects
                        </Heading>
                        <Text size="1" color="gray">
                            Selected personal projects
                        </Text>
                    </div>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                    {List.map((project, index) => (
                        <Card variant="surface" key={index} className={cls.Projects}>
                            <div className={cls.ProjectImageContainer}>
                                <img src={project.image} alt={project.name} className={cls.ProjectImage} />
                                <div className={cls.ProjectTech}>
                                    {project.tech.map((tech, techIndex) => (
                                        <Badge variant="outline" key={techIndex} size="1">
                                            <span>{tech}</span>
                                        </Badge>
                                    ))}
                                </div>
                            </div>
                            <div className={cls.ProjectContent}>
                                <div className={cls.ProjectInfo}>
                                    <Heading size="4" className={"PrettyTitle"}>
                                        {project.name} <Badge size="1">{project.type}</Badge>
                                    </Heading>
                                    <Text size="2" color="gray">
                                        {project.description}
                                    </Text>
                                </div>
                                <div className={cls.Action}>
                                    {project.buttons.map((button, buttonIndex) => (
                                        <a href={button.url} target="_blank" rel="noreferrer" key={buttonIndex}>
                                            <Button size="2" variant="surface">
                                                {button.name}
                                            </Button>
                                        </a>
                                    ))}
                                </div>
                            </div>
                        </Card>
                    ))}
                </div>
            </Element>
            <Element name="contact-me" className={cls.Section}>
                <div className={cls.Heading}>
                    <IconButton className={cls.Icons} size="4" variant="surface">
                        <PiPhoneCallDuotone size={25} />
                    </IconButton>
                    <div className={cls.Inf}>
                        <Heading style={{ "--text-color": "#e2d1d4" } as React.CSSProperties} className={"PrettyTitle"} size="4">
                            contact
                        </Heading>
                        <Text size="1" color="gray">
                            Email is the best way to reach me
                        </Text>
                    </div>
                </div>
                <div className={cls.BodyContact}>
                    <Text align="center" size="3" color="gray">
                        For work, please contact me via email: <Link color="gray" href="mailto:me@amayakuro.com">me@amayakuro.com</Link>
                    </Text>

                    <div className={cls.List}>
                        {ListSocial.map((social, index) => (
                            <Tooltip content={social.name} key={index}>
                                <a href={social.url} target="_blank" title={social.name} rel="noreferrer">
                                    <IconButton size="4" variant="surface" className={cls.Social}>
                                        {social.icon}
                                    </IconButton>
                                </a>
                            </Tooltip>
                        ))}
                    </div>
                </div>
            </Element>
        </div>
    )
}
