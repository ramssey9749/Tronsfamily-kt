var jayson_data = [

// starting level
  {
    "name": "skip tutorial button",
    "src": "file-tree/global-files/global-imgs/plays.png",
    "x": 100,
    "y": 50,
    "r": 180,
    "width": 50,
    "height": 50,
    "zoomLevel": 0,
    "task": "toLevel(2)"
  },
  {
    "name": "start tutorial button",
    "src": "file-tree/global-files/global-imgs/plays.png",
    "x": 200,
    "y": 50,
    "r": 0,
    "width": 50,
    "height": 50,
    "zoomLevel": 0,
    "task": "moveToxy(300,630); toLevel(1)"
  },

// tutorial items 
  {
    "name": "color pixels",
    "src": "file-tree/main-files/imgs/ai2.png",
    "x": 100,
    "y": 250,
    "r": 0,
    "width": 100,
    "height": 100,
    "zoomLevel": 1,
    "task": ""
  },
  {
    "name": "play sound",
    "src": "file-tree/global-files/global-imgs/plays.png",
    "x": 100,
    "y": 420,
    "r": 0,
    "width": 100,
    "height": 100,
    "zoomLevel": 1,
    "task": "playsound('file-tree/main-files/snds/scanner.wav')"
  },
  {
    "name": "move down",
    "src": "file-tree/global-files/global-imgs/plays.png",
    "x": 100,
    "y": 600,
    "r": 90,
    "width": 100,
    "height": 100,
    "zoomLevel": 1,
    "task": "moveToxy(0, 200)"
  },
  {
    "name": "to the face",
    "src": "file-tree/global-files/global-imgs/plays.png",
    "x": 100,
    "y": 770,
    "r": 0,
    "width": 100,
    "height": 100,
    "zoomLevel": 1,
    "task": "moveToxy(0,0); toLevel(500)"
  },
  {
    "name": "back to the tutorial",
    "src": "file-tree/tutorial/tutorial-imgs/face.gif",
    "x": 50,
    "y": 180,
    "r": 0,
    "width": 200,
    "height": 200,
    "zoomLevel": 500,
    "task": "moveToxy(0, 200); toLevel(1)"
  },
  {
    "name": "color static",
    "src": "file-tree/tutorial/tutorial-imgs/color-static.gif",
    "x": 235,
    "y": 950,
    "r": 0,
    "width": 100,
    "height": 100,
    "zoomLevel": 1,
    "task": ""
  },

  {
    "name": "exit tutorial button",
    "src": "file-tree/global-files/global-imgs/back.png",
    "x": 240,
    "y": 80,
    "r": 0,
    "width": 100,
    "height": 100,
    "zoomLevel": 1,
    "task": "moveToxy(window.innerWidth / 3,window.innerHeight / 3); toLevel(0)"
  },

// the other items
  {
    "name": "rainbow static",
    "src": "file-tree//main-files/imgs/ai3.png",
    "x": 100,
    "y": 150,
    "r": 0,
    "width": 100,
    "height": 100,
    "zoomLevel": 2,
    "task": ""
  }
];
