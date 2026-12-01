// EDIT TEXT HERE. These are the paragraphs and figure captions shown on the page.
// overview: above the images. Each figures entry: caption and paragraph below that row.
{
  const text = {
    "title": "Yagi-Uda Antenna System for VHF Radio Front-End",
    "overview": `Designed a half-wave dipole, and Yagi-Uda antenna for VHF radio front-end, 
  integrated with an RF front-end for recieving terrestial and satellite signals in the 144-148 MHz band. 
  The system was tested via calibratio, signal reception from the ISS, and decoding of ACARS packets.

  Designing a Yagi-Uda antenna involves determining the optimal lengths and spacing of the elements to 
  achieve the desired gain and directivity. With a design constraint of 4 elements, the antenna was designed 
  to have three directors and one reflector, with the driven element being a half-wave dipole. Picked up ACARS 
  signals from local Billy Bishop Airport channel (131.475 MHz AM) approximately 4km away from antenna base station, 
  and decoded using BlackCat software.

  `,
    "figures": [
      {
        "caption": "PDMS implementation: board layout and bring-up",
        "paragraph": `Here is the PDMS. It uses relay-based switching to provide peripherals like cameras,
GPS, LiDAR, and radar with reliable power. In this 6 layer board (SIG-GND-SIG-PWR-GND-PWR), 20 channels have their current monitored
 using a small low-side resistor, fed to an amplifier, then to the ADC. Currently working on an improved version, 
 replacing MCU with STM32, replacing relays with high side MOSFETs, and replacing 12-5V LDO with a buck converter.`
      },
      {
        "caption": "High Level Schematics and our Self-Driving Vehicle"
      }
    ]
  };

  // IMAGE SETTINGS BELOW. You only need this section to change images, labels, or sizing.
  projects.push({
    "id": "yagi-uda",
    "title": text.title,
    "category": "Wireless",
    "assets": [
      {
        "src": "images/yagi-uda/blackcat_acars_decoding.png",
        "caption": "ACARS decoding from Billy Bishop Airport (CYTZ) using BlackCat software"
      },
      {
        "src": "images/yagi-uda/acars_waterfall.png",
        "caption": "ACARS waterfall and decoded packets from CYTZ."
      },
      {
        "src": "images/yagi-uda/iss_aim.png",
        "caption": "Directing the antenna towards the ISS based on overhead pass predictions."
      },
      {
        "src": "images/yagi-uda/iss_waterfall.png",
        "caption": "Recorded watfall of ISS APRS transmissions at 145.8 MHz."
      }
    ],
    "figures": [
      {
        "caption": text.figures[0].caption,
        "images": [
          {
            "src": "images/yagi-uda/blackcat_acars_decoding.png",
            "width": 44.199
          },
          {
            "src": "images/yagi-uda/acars_waterfall.png",
            "width": 55.801
          }
        ],
        "layout": {
          "width": 718,
          "align": "center",
          "gap": 8,
          "imageHeight": 180
        },
        "paragraph": text.figures[0].paragraph
      },
      {
        "caption": text.figures[1].caption,
        "images": [
          {
            "src": "images/yagi-uda/iss_aim.png",
            "width": 65.163
          },
          {
            "src": "images/yagi-uda/iss_waterfall.png",
            "width": 34.837
          }
        ],
        "layout": {
          "width": 654,
          "align": "center",
          "gap": 8,
          "imageHeight": 300
        },
        "paragraph": text.figures[1].paragraph
      }
    ],
    "overview": text.overview
  });
}
