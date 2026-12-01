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
  to have three directors and one reflector, with the driven element being a half-wave dipole. 
  
  The complete system was evaluated through antenna characterization, 
  ACARS packet decoding, and reception of satellite transmissions 
  from the International Space Station (ISS).
  
  

  `,
    "figures": [
      {
        "caption": "Terrestrial ACARS reception and decoding from Billy Bishop Airport (CYTZ)",
        "paragraph": `Picked up ACARS signals from local Billy Bishop Airport channel (131.475 MHz AM) approximately 4km away from antenna recieving station, 
  and decoded using BlackCat software. A software-defined radio was used to receive and decode the ACARS transmissions, and the packets were decoded using the BlackCat ACARS software. `
      },
      {
        "caption": "International Space Station (ISS) signal reception.",
        "paragraph": `Using a predicted overhead pass of the ISS, the antenna was directed towards the satellite to receive APRS transmissions at 145.8 MHz.
        The received signals were recorded and analyzed to confirm successful reception of the satellite transmissions, and the antenna's ability to recieve VHF transmissions from a satellite in low Earth orbit.`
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
            "width": 55
          },
          {
            "src": "images/yagi-uda/acars_waterfall.png",
            "width": 55
          }
        ],
        "layout": {
          "width": 760,
          "align": "center",
          "gap": 8,
          "imageHeight": 200
        },
        "paragraph": text.figures[0].paragraph
      },
      {
        "caption": text.figures[1].caption,
        "images": [
          {
            "src": "images/yagi-uda/iss_aim.png",
            "width": 30
          },
          {
            "src": "images/yagi-uda/iss_waterfall.png",
            "width": 55
          }
        ],
        "layout": {
          "width": 760,
          "align": "center",
          "gap": 8,
          "imageHeight": 200
        },
        "paragraph": text.figures[1].paragraph
      }
    ],
    "overview": text.overview
  });
}
