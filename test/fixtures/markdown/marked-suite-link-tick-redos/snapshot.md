## tokenizes: tokens

```
enter:paragraph[0,1483] enter:chunk-text[0,1482] enter:data[0,17] exit:data[0,17] enter:data[17,69] exit:data[17,69] enter:data[69,155] exit:data[69,155] enter:data[155,232] exit:data[155,232] enter:code-text[232,242] enter:code-text-sequence[232,233] exit:code-text-sequence[232,233] enter:code-text-data[233,241] exit:code-text-data[233,241] enter:code-text-sequence[241,242] exit:code-text-sequence[241,242] exit:code-text[232,242] enter:data[242,265] exit:data[242,265] enter:data[265,376] exit:data[265,376] enter:data[376,447] exit:data[376,447] enter:code-text[447,454] enter:code-text-sequence[447,449] exit:code-text-sequence[447,449] enter:code-text-data[449,452] exit:code-text-data[449,452] enter:code-text-sequence[452,454] exit:code-text-sequence[452,454] exit:code-text[447,454] enter:data[454,457] exit:data[454,457] enter:code-text[457,465] enter:code-text-sequence[457,459] exit:code-text-sequence[457,459] enter:code-text-data[459,463] exit:code-text-data[459,463] enter:code-text-sequence[463,465] exit:code-text-sequence[463,465] exit:code-text[457,465] enter:data[465,468] exit:data[465,468] enter:code-text[468,476] enter:code-text-sequence[468,470] exit:code-text-sequence[468,470] enter:code-text-data[470,474] exit:code-text-data[470,474] enter:code-text-sequence[474,476] exit:code-text-sequence[474,476] exit:code-text[468,476] enter:data[476,479] exit:data[476,479] enter:code-text[479,486] enter:code-text-sequence[479,481] exit:code-text-sequence[479,481] enter:code-text-data[481,484] exit:code-text-data[481,484] enter:code-text-sequence[484,486] exit:code-text-sequence[484,486] exit:code-text[479,486] enter:data[486,489] exit:data[486,489] enter:code-text[489,499] enter:code-text-sequence[489,491] exit:code-text-sequence[489,491] enter:code-text-data[491,497] exit:code-text-data[491,497] enter:code-text-sequence[497,499] exit:code-text-sequence[497,499] exit:code-text[489,499] enter:data[499,502] exit:data[499,502] enter:code-text[502,509] enter:code-text-sequence[502,504] exit:code-text-sequence[502,504] enter:code-text-data[504,507] exit:code-text-data[504,507] enter:code-text-sequence[507,509] exit:code-text-sequence[507,509] exit:code-text[502,509] enter:data[509,512] exit:data[509,512] enter:code-text[512,518] enter:code-text-sequence[512,514] exit:code-text-sequence[512,514] enter:code-text-data[514,516] exit:code-text-data[514,516] enter:code-text-sequence[516,518] exit:code-text-sequence[516,518] exit:code-text[512,518] enter:data[518,576] exit:data[518,576] enter:code-text[576,619] enter:code-text-sequence[576,577] exit:code-text-sequence[576,577] enter:code-text-data[577,618] exit:code-text-data[577,618] enter:code-text-sequence[618,619] exit:code-text-sequence[618,619] exit:code-text[576,619] enter:data[619,854] exit:data[619,854] enter:data[854,969] exit:data[854,969] enter:code-text[969,991] enter:code-text-sequence[969,970] exit:code-text-sequence[969,970] enter:code-text-data[970,990] exit:code-text-data[970,990] enter:code-text-sequence[990,991] exit:code-text-sequence[990,991] exit:code-text[969,991] enter:data[991,1053] exit:data[991,1053] enter:code-text[1053,1074] enter:code-text-sequence[1053,1055] exit:code-text-sequence[1053,1055] enter:code-text-data[1055,1072] exit:code-text-data[1055,1072] enter:code-text-sequence[1072,1074] exit:code-text-sequence[1072,1074] exit:code-text[1053,1074] enter:data[1074,1246] exit:data[1074,1246] enter:data[1246,1300] exit:data[1246,1300] enter:data[1300,1352] exit:data[1300,1352] enter:code-text[1352,1385] enter:code-text-sequence[1352,1353] exit:code-text-sequence[1352,1353] enter:code-text-data[1353,1384] exit:code-text-data[1353,1384] enter:code-text-sequence[1384,1385] exit:code-text-sequence[1384,1385] exit:code-text[1352,1385] enter:data[1385,1482] exit:data[1385,1482] exit:chunk-text[0,1482] exit:paragraph[0,1483] end=1483
```

## parses: tree

```
Root[0,1483]
  children: Paragraph[0,1483]
    children[0]: Text[2,50] value="dash_capstyle: ['butt' | 'round' | 'projecting']"
    children[1]: Text[50,51] value="\n"
    children[2]: Text[53,98] value="dash_joinstyle: ['miter' | 'round' | 'bevel']"
    children[3]: Text[98,99] value="\n"
    children[4]: Text[101,141] value="dashes: sequence of on/off ink in points"
    children[5]: Text[141,142] value="\n"
    children[6]: Text[144,219] value="drawstyle: ['default' | 'steps' | 'steps-pre' | 'steps-mid' | 'steps-post']"
    children[7]: Text[219,220] value="\n"
    children[8]: Text[222,232] value="figure: a "
    children[9]: InlineCode[232,242] value="~.Figure"
    children[10]: Text[242,251] value=" instance"
    children[11]: Text[251,252] value="\n"
    children[12]: Text[254,320] value="fillstyle: ['full' | 'left' | 'right' | 'bottom' | 'top' | 'none']"
    children[13]: Text[320,321] value="\n"
    children[14]: Text[323,340] value="gid: an id string"
    children[15]: Text[340,341] value="\n"
    children[16]: Text[343,356] value="label: object"
    children[17]: Text[356,357] value="\n"
    children[18]: Text[359,447] value="linestyle or ls: ['solid' | 'dashed', 'dashdot', 'dotted' | (offset, on-off-dash-seq) | "
    children[19]: InlineCode[447,454] value="'-'"
    children[20]: Text[454,457] value=" | "
    children[21]: InlineCode[457,465] value="'--'"
    children[22]: Text[465,468] value=" | "
    children[23]: InlineCode[468,476] value="'-.'"
    children[24]: Text[476,479] value=" | "
    children[25]: InlineCode[479,486] value="':'"
    children[26]: Text[486,489] value=" | "
    children[27]: InlineCode[489,499] value="'None'"
    children[28]: Text[499,502] value=" | "
    children[29]: InlineCode[502,509] value="' '"
    children[30]: Text[509,512] value=" | "
    children[31]: InlineCode[512,518] value="''"
    children[32]: Text[518,519] value="]"
    children[33]: Text[519,520] value="\n"
    children[34]: Text[522,560] value="linewidth or lw: float value in points"
    children[35]: Text[560,561] value="\n"
    children[36]: Text[563,576] value="marker: :mod:"
    children[37]: InlineCode[576,619] value="A valid marker style <matplotlib.markers>"
    children[38]: Text[619,620] value="\n"
    children[39]: Text[622,666] value="markeredgecolor or mec: any matplotlib color"
    children[40]: Text[666,667] value="\n"
    children[41]: Text[669,714] value="markeredgewidth or mew: float value in points"
    children[42]: Text[714,715] value="\n"
    children[43]: Text[717,761] value="markerfacecolor or mfc: any matplotlib color"
    children[44]: Text[761,762] value="\n"
    children[45]: Text[764,814] value="markerfacecoloralt or mfcalt: any matplotlib color"
    children[46]: Text[814,815] value="\n"
    children[47]: Text[817,840] value="markersize or ms: float"
    children[48]: Text[840,841] value="\n"
    children[49]: Text[843,952] value="markevery: [None | int | length-2 tuple of int | slice | list/array of int | float | length-2 tuple of float]"
    children[50]: Text[952,953] value="\n"
    children[51]: Text[955,969] value="path_effects: "
    children[52]: InlineCode[969,991] value="~.AbstractPathEffect"
    children[53]: Text[991,992] value="\n"
    children[54]: Text[994,1053] value="picker: float distance in points or callable pick function "
    children[55]: InlineCode[1053,1074] value="fn(artist, event)"
    children[56]: Text[1074,1075] value="\n"
    children[57]: Text[1077,1113] value="pickradius: float distance in points"
    children[58]: Text[1113,1114] value="\n"
    children[59]: Text[1116,1140] value="rasterized: bool or None"
    children[60]: Text[1140,1141] value="\n"
    children[61]: Text[1143,1206] value="sketch_params: (scale: float, length: float, randomness: float)"
    children[62]: Text[1206,1207] value="\n"
    children[63]: Text[1209,1227] value="snap: bool or None"
    children[64]: Text[1227,1228] value="\n"
    children[65]: Text[1230,1280] value="solid_capstyle: ['butt' | 'round' |  'projecting']"
    children[66]: Text[1280,1281] value="\n"
    children[67]: Text[1283,1329] value="solid_joinstyle: ['miter' | 'round' | 'bevel']"
    children[68]: Text[1329,1330] value="\n"
    children[69]: Text[1332,1352] value="transform: a :class:"
    children[70]: InlineCode[1352,1385] value="matplotlib.transforms.Transform"
    children[71]: Text[1385,1394] value=" instance"
    children[72]: Text[1394,1395] value="\n"
    children[73]: Text[1397,1414] value="url: a url string"
    children[74]: Text[1414,1415] value="\n"
    children[75]: Text[1417,1430] value="visible: bool"
    children[76]: Text[1430,1431] value="\n"
    children[77]: Text[1433,1448] value="xdata: 1D array"
    children[78]: Text[1448,1449] value="\n"
    children[79]: Text[1451,1466] value="ydata: 1D array"
    children[80]: Text[1466,1467] value="\n"
    children[81]: Text[1469,1482] value="zorder: float"
```

## prints {"mode":"beautify"}: code

```
dash_capstyle: ['butt' | 'round' | 'projecting']
dash_joinstyle: ['miter' | 'round' | 'bevel']
dashes: sequence of on/off ink in points
drawstyle: ['default' | 'steps' | 'steps-pre' | 'steps-mid' | 'steps-post']
figure: a `~.Figure` instance
fillstyle: ['full' | 'left' | 'right' | 'bottom' | 'top' | 'none']
gid: an id string
label: object
linestyle or ls: ['solid' | 'dashed', 'dashdot', 'dotted' | (offset, on-off-dash-seq) | `'-'` | `'--'` | `'-.'` | `':'` | `'None'` | `' '` | `''`]
linewidth or lw: float value in points
marker: :mod:`A valid marker style <matplotlib.markers>`
markeredgecolor or mec: any matplotlib color
markeredgewidth or mew: float value in points
markerfacecolor or mfc: any matplotlib color
markerfacecoloralt or mfcalt: any matplotlib color
markersize or ms: float
markevery: [None | int | length-2 tuple of int | slice | list/array of int | float | length-2 tuple of float]
path_effects: `~.AbstractPathEffect`
picker: float distance in points or callable pick function `fn(artist, event)`
pickradius: float distance in points
rasterized: bool or None
sketch_params: (scale: float, length: float, randomness: float)
snap: bool or None
solid_capstyle: ['butt' | 'round' |  'projecting']
solid_joinstyle: ['miter' | 'round' | 'bevel']
transform: a :class:`matplotlib.transforms.Transform` instance
url: a url string
visible: bool
xdata: 1D array
ydata: 1D array
zorder: float
```

## prints {"mode":"copy"}: code

```
  dash_capstyle: ['butt' | 'round' | 'projecting']
  dash_joinstyle: ['miter' | 'round' | 'bevel']
  dashes: sequence of on/off ink in points
  drawstyle: ['default' | 'steps' | 'steps-pre' | 'steps-mid' | 'steps-post']
  figure: a `~.Figure` instance
  fillstyle: ['full' | 'left' | 'right' | 'bottom' | 'top' | 'none']
  gid: an id string
  label: object
  linestyle or ls: ['solid' | 'dashed', 'dashdot', 'dotted' | (offset, on-off-dash-seq) | ``'-'`` | ``'--'`` | ``'-.'`` | ``':'`` | ``'None'`` | ``' '`` | ``''``]
  linewidth or lw: float value in points
  marker: :mod:`A valid marker style <matplotlib.markers>`
  markeredgecolor or mec: any matplotlib color
  markeredgewidth or mew: float value in points
  markerfacecolor or mfc: any matplotlib color
  markerfacecoloralt or mfcalt: any matplotlib color
  markersize or ms: float
  markevery: [None | int | length-2 tuple of int | slice | list/array of int | float | length-2 tuple of float]
  path_effects: `~.AbstractPathEffect`
  picker: float distance in points or callable pick function ``fn(artist, event)``
  pickradius: float distance in points
  rasterized: bool or None
  sketch_params: (scale: float, length: float, randomness: float)
  snap: bool or None
  solid_capstyle: ['butt' | 'round' |  'projecting']
  solid_joinstyle: ['miter' | 'round' | 'bevel']
  transform: a :class:`matplotlib.transforms.Transform` instance
  url: a url string
  visible: bool
  xdata: 1D array
  ydata: 1D array
  zorder: float

```
