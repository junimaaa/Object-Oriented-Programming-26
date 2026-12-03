export class PauseMenu {
    constructor(menuElement) {
        this.menuElement = menuElement;
        this.isOpen = false;
    }

    open() {
        this.isOpen = true;
        this.menuElement.classList.remove("hidden");
    }

    close() {
        this.isOpen = false;
        this.menuElement.classList.add("hidden");
    }

    toggle(){
        if (this.isOpen) this.close();
        else this.open();
    }
}
