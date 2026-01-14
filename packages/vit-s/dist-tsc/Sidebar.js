import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import React, { useCallback } from 'react';
import { makeStyles, IconButton, Code as CodeIcon, InvertColors as InvertColorsIcon, } from '@vitessce/styles';
const useStyles = makeStyles()(() => ({
    sidebarContainer: {
        backgroundColor: 'silver',
        width: '30px',
        height: '100%',
    },
    sidebarUl: {
        listStyleType: 'none',
        margin: 0,
        padding: 0,
    },
    sidebarLi: {},
    sidebarIconButton: {
        padding: '3px',
    },
    sidebarIcon: {
        color: 'black',
        width: '24px',
        height: '24px',
    },
}));
export function Sidebar(props) {
    const { theme, setTheme, configEditable, themeEditable, } = props;
    const { classes } = useStyles();
    const onToggleTheme = useCallback(() => {
        setTheme(theme === 'dark' ? 'light2' : 'dark');
    }, [theme]);
    return (_jsx("div", { className: classes.sidebarContainer, children: _jsxs("ul", { className: classes.sidebarUl, children: [themeEditable ? (_jsx("li", { className: classes.sidebarLi, children: _jsx(IconButton, { alt: "Change theme", onClick: onToggleTheme, "aria-label": "Change theme", className: classes.sidebarIconButton, children: _jsx(InvertColorsIcon, { className: classes.sidebarIcon }) }) })) : null, configEditable ? (_jsx("li", { className: classes.sidebarLi, children: _jsx(IconButton, { alt: "Edit configuration", onClick: () => { }, "aria-label": "Edit configuration", className: classes.sidebarIconButton, children: _jsx(CodeIcon, { className: classes.sidebarIcon }) }) })) : null] }) }));
}
