package com.greendrop.admin.view;

import com.greendrop.model.User;
import com.greendrop.service.AdminService;
import com.vaadin.flow.component.grid.Grid;
import com.vaadin.flow.component.orderedlayout.VerticalLayout;
import com.vaadin.flow.router.Route;
import org.springframework.beans.factory.annotation.Autowired;

import java.util.List;

@Route("leaderboard")
public class LeaderboardView extends VerticalLayout {

    private final AdminService adminService;
    private final Grid<User> grid = new Grid<>(User.class);

    @Autowired
    public LeaderboardView(AdminService adminService) {
        this.adminService = adminService;
        configureGrid();
        add(grid);
        updateLeaderboard();
    }

    private void configureGrid() {
        grid.setColumns("username", "points", "streak");
        grid.setHeader("Leaderboard");
    }

    private void updateLeaderboard() {
        List<User> users = adminService.getLeaderboard();
        grid.setItems(users);
    }
}