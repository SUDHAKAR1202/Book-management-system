import React from "react";
import {
    Drawer, List, ListItemButton, ListItemIcon, ListItemText,
    Toolbar, IconButton, Divider, Box
} from "@mui/material";
import DashboardIcon from "@mui/icons-material/Dashboard";
import BookIcon from "@mui/icons-material/MenuBook";
import MenuIcon from "@mui/icons-material/Menu";

const drawerWidth = 220;

export default function Sidebar({ open, toggleDrawer }) {
    return (
        <Drawer
            variant="persistent"
            open={open}
            sx={{
                width: drawerWidth,
                flexShrink: 0,
                "& .MuiDrawer-paper": {
                    width: drawerWidth,
                    boxSizing: "border-box",
                    bgcolor: "#1E293B",
                    color: "white",
                },
            }}
        >

            <Toolbar
                sx={{ display: "flex", justifyContent: "flex-end", px: 2 }}
            >
                <IconButton onClick={toggleDrawer} sx={{ color: "white" }}>
                    <MenuIcon />
                </IconButton>
            </Toolbar>
            <Divider sx={{ borderColor: "rgba(255,255,255,0.2)" }} />

            <List>
                <ListItemButton sx={{ "&:hover": { bgcolor: "primary.dark" } }}>
                    <ListItemIcon sx={{ color: "white" }}>
                        <DashboardIcon />
                    </ListItemIcon>
                    <ListItemText primary="Dashboard" />
                </ListItemButton>

                <ListItemButton sx={{ "&:hover": { bgcolor: "primary.dark" } }}>
                    <ListItemIcon sx={{ color: "white" }}>
                        <BookIcon />
                    </ListItemIcon>
                    <ListItemText primary="Books" />
                </ListItemButton>
            </List>
        </Drawer>
    );
}
