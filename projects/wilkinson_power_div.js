// EDIT TEXT HERE. These are the paragraphs and figure captions shown on the page.
// overview: above the images. Each figures entry: caption and paragraph below that row.
{
    const text = {
        "title": "3dB Wilkinson Power Divider for 1GHz",
        "overview": `Designed, simulated, and charcaterized a 3dB Wilkinson Power Divider operating at the design frequency of 1GHz. 
    The circuit was designed using Agilent ADS, fabricated, and later characterized using a Vector Network Analyzer. 
    
    The Wilkinson Power Divider is a three-port network that divides an input signal into two equal output signals while maintaining impedance matching and isolation between the output ports.
    It utilizes two quarter-wavlength tramission lines and an isolation resistor between its two output ports to achieve this behaviour. Under even-mode excitation, no current flows through the isolation resistor, 
    and the output ports are matched to the input port. Under odd-mode excitation, the isolation resistor provides a path for current to flow between the output ports, allowing for power to be dissipated
    resulting in isolation between them, while maintaining reciprocity and matching. 
    
    Both simulated and measured scattering paramteres were examined to evaluate the performance of the fabricated device. 
    The measured results were also compared between power divider with and without the isolation resistor to observe its effects on insertion loss, matching and isolation. 
  
  
  

  `,
        "figures": [
            {
                "caption": "High level schematic and final fabricated 3dB Wilkinson Power Divider operating at 1GHz.",
                "paragraph": `The divider was designed in Agilent ADS using two quarter-wavelength 
                    transmission lines with characteristic impedance of \\(\\sqrt{2}Z_0 = 70.7\\,\\Omega\\) and of \\(2Z_0 = 100\\,\\Omega\\), where \\(Z_0 = 50\\,\\Omega\\). `
            },
            {
                "caption": "Simulated and measured scattering parameters of the Wilkinson Power Divider with and without the isolation resistor.",
                "paragraph": `The scattering parameters were measured using a Vector Network Analyzer. 
                    The results show that the isolation resistor is necessary to achieve isolation between the output ports, while maintaining matching and reciprocity. `
            }
        ]
    };



    // IMAGE SETTINGS BELOW. You only need this section to change images, labels, or sizing.
    projects.push({
        "id": "wilkinson-power-divider",
        "title": text.title,
        "category": "RF & Wireless",
        "assets": [
            {
                "src": "images/wilkinson/wilkinson_schematic.png",
                "caption": "High level schematic of the Wilkinson Power Divider. (Pozar, Microwave Engineering, 4th Edition)"
            },
            {
                "src": "images/wilkinson/fabbed_divider.jpg",
                "caption": "Fabricated 1GHz Wilkinson Power Divider."
            },
            {
                "src": "images/wilkinson/with_resistor_sim.png",
                "caption": "Simulated performance of the Wilkinson Power Divider with an isolation resistor."
            },
            {
                "src": "images/wilkinson/with_resistor_vna_results.png",
                "caption": "Measured performance of the Wilkinson Power Divider with an isolation resistor."
            }
        ],
        "figures": [
            {
                "caption": text.figures[0].caption,
                "images": [
                    {
                        "src": "images/wilkinson/wilkinson_schematic.png",
                        "width": 200
                    },
                    {
                        "src": "images/wilkinson/fabbed_divider.jpg",
                        "width": 100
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
                        "src": "images/wilkinson/with_resistor_sim.png",
                        "width": 150
                    },
                    {
                        "src": "images/wilkinson/with_resistor_vna_results.png",
                        "width": 80
                    }
                ],
                "layout": {
                    "width": 1000,
                    "align": "center",
                    "gap": 15,
                    "imageHeight": 400
                },
                "paragraph": text.figures[1].paragraph
            }
        ],
        "overview": text.overview
    });

}