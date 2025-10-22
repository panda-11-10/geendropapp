package com.greendrop.admin.view;

import com.greendrop.model.User;
import com.greendrop.service.AdminService;
import com.vaadin.flow.component.grid.Grid;
import com.vaadin.flow.component.orderedlayout.VerticalLayout;
import com.vaadin.flow.router.Route;
import org.springframework.beans.factory.annotation.Autowired;

import java.util.List;

@Route("achievements")
public class AchievementsView extends VerticalLayout {

    private final AdminService adminService;
    private final Grid<User> achievementsGrid;

    @Autowired
    public AchievementsView(AdminService adminService) {
        this.adminService = adminService;
        this.achievementsGrid = new Grid<>(User.class);
        setupGrid();
        add(achievementsGrid);
        updateAchievements();
    }

    private void setupGrid() {
        achievementsGrid.setColumns("name", "points", "achievements");
        achievementsGrid.setHeader("User Achievements");
    }

    private void updateAchievements() {
        List<User> users = adminService.getAllUsersWithAchievements();
        achievementsGrid.setItems(users);
    }
}