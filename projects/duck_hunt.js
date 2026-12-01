// EDIT TEXT HERE. These are the paragraphs and figure captions shown on the page.
// overview: above the images. Each figures entry: caption and paragraph below that row.
{
    const text = {
        "title": "Byte the Bullet - STM32 Embedded Vision System",
        "overview": `Developed a camera-based target detection system using an STM32 micronctroller and Python GUI, inspired by the game Duck Hunt. The system integrated 
        a camera module, image processing algorithms to recognize and detect targets, and a finite-state machine to manage the game logic and user interactions. 
        Image capture was implemented using DCMI and DMA, which allowed image data to be transferred directly from the camera to memory without CPU intervention, enabling efficient and real-time image processing.
        The FSM controlled the game flow, and coordinated the image capture, hit detection, and progression. Communication between the STM32 Microcontroller and the Python GUI was established using UART.
        
  

  `,
        "figures": [
            {
                "caption": "FSM for the game."
            },
            {
                "caption": "Environmental brightness calibration to determine the white pixel threshold for target detection.",
                "paragraph": `
                \\[T_{\\mathrm{cal}} = \\frac{\\mu_1 + \\mu_2 + \\mu_3}{3}\\]
                    where \\(\\mu_1\\), \\(\\mu_2\\), and \\(\\mu_3\\) represent the mean 
                    pixel brightness of each calibration capture.
                The camera was calibrated in different lighting conditions to establish a baseline for the white pixel threshold. This threshold was used to identify the target in the image. 
                    The calibration process involved capturing three images of a white object in the current game environment, at a distance the user intended to play from. 
                    
                    The algorithm processed a small region of interest (ROI) in the center of the image, which also acted as the aiming scope for the player.
                    The average pixel brightness of the ROI of all three images were calculated, and the average of these was used to establish a calibrated reference threshold, \\(T_{\\mathrm{cal}}\\) for white-pixel detection.

                    This threshold was used henceforth during gameplay to register hits or misses. This allowed the system to adapt to varying environmental lighting conditions, display brightnesses, and maintain accurate target detection.`
            }
        ]
    };



    // IMAGE SETTINGS BELOW. You only need this section to change images, labels, or sizing.
    projects.push({
        "id": "duck-hunt",
        "title": text.title,
        "category": "Embedded Systems",
        "assets": [
            {
                "src": "images/duck_hunt/duck_hunt_fsm.png",
                "caption": "Finite State Machine (FSM) for the game."
            },
            {
                "src": "images/duck_hunt/calibration.png",
                "caption": "Calibration of the camera for target detection."
            }
        ],
        "figures": [
            {
                "caption": text.figures[0].caption,
                "images": [
                    {
                        "src": "images/duck_hunt/duck_hunt_fsm.png",
                        "width": 200
                    }
                ],
                "layout": {
                    "width": 1000,
                    "align": "center",
                    "gap": 15,
                    "imageHeight": 400
                },
                "paragraph": text.figures[0].paragraph
            },
            {
                "caption": text.figures[1].caption,
                "images": [
                    {
                        "src": "images/duck_hunt/calibration.png",
                        "width": 200
                    }
                ],
                "layout": {
                    "width": 1000,
                    "align": "center",
                    "gap": 15,
                    "imageHeight": 250
                },
                "paragraph": text.figures[1].paragraph
            }

        ],
        "overview": text.overview
    });

}