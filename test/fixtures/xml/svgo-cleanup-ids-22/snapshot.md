## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" attr[40,45|47,56|46,47|56,57]" attr[58,64|66,75|65,66|75,76]" open[0,77|1,4] text[77,80] attr[96,98|100,101|99,100|101,102]" open[80,103|81,95] text[103,108] attr[114,124|126,130|125,126|130,131]" attr[132,138|140,141|139,140|141,142]" open[108,144|109,113|142,143]/ text[144,147] close[147,164|149,163] text[164,167] attr[183,185|187,205|186,187|205,206]" attr[207,211|213,215|212,213|215,216]" attr[217,230|232,246|231,232|246,247]" attr[248,265|267,298|266,267|298,299]" attr[300,302|304,313|303,304|313,314]" attr[315,317|319,328|318,319|328,329]" attr[330,332|334,344|333,334|344,345]" attr[346,348|350,358|349,350|358,359]" open[167,361|168,182|359,360]/ text[361,364] attr[372,374|376,377|375,376|377,378]" attr[379,384|386,418|385,386|418,419]" attr[420,421|423,433|422,423|433,434]" attr[435,440|442,451|441,442|451,452]" attr[453,454|456,467|455,456|467,468]" attr[469,475|477,486|476,477|486,487]" open[364,488|365,371] text[488,493] attr[509,521|523,532|522,523|532,533]" open[493,535|494,508|533,534]/ text[535,538] close[538,547|540,546] text[547,550] attr[553,562|564,615|563,564|615,616]" open[550,617|551,552] text[617,622] attr[628,629|631,877|630,631|877,878]" attr[879,884|886,1093|885,886|1093,1094]" attr[1095,1104|1106,1161|1105,1106|1161,1162]" open[622,1164|623,627|1162,1163]/ text[1164,1167] close[1167,1171|1169,1170] text[1171,1172] close[1172,1178|1174,1177] text[1178,1179] end=1179
```

## parses: tree

```
Document[0,1179]
  childNodes: Element[0,1178] name="svg" name[1,4] content[77,1172] startTag[0,77] endTag[1172,1178]
    attributes[0]: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    attributes[1]: Attribute[40,57] name="width" value="1950.1315" name[40,45] value[47,56]
    attributes[2]: Attribute[58,76] name="height" value="1740.1298" name[58,64] value[66,75]
    childNodes[0]: Text[77,80] value="\n  "
    childNodes[1]: Element[80,164] name="linearGradient" name[81,95] content[103,147] startTag[80,103] endTag[147,164]
      attributes: Attribute[96,102] name="id" value="a" name[96,98] value[100,101]
      childNodes[0]: Text[103,108] value="\n    "
      childNodes[1]: Element[108,144] name="stop" selfClosing name[109,113] content[144,144] startTag[108,144]
        attributes[0]: Attribute[114,131] name="stop-color" value="#f00" name[114,124] value[126,130]
        attributes[1]: Attribute[132,142] name="offset" value="0" name[132,138] value[140,141]
      childNodes[2]: Text[144,147] value="\n  "
    childNodes[2]: Text[164,167] value="\n  "
    childNodes[3]: Element[167,361] name="linearGradient" selfClosing name[168,182] content[361,361] startTag[167,361]
      attributes[0]: Attribute[183,206] name="id" value="linearGradient3520" name[183,185] value[187,205]
      attributes[1]: Attribute[207,216] name="href" value="#a" name[207,211] value[213,215]
      attributes[2]: Attribute[217,247] name="gradientUnits" value="userSpaceOnUse" name[217,230] value[232,246]
      attributes[3]: Attribute[248,299] name="gradientTransform" value="translate(7991.4092,-7484.0182)" name[248,265] value[267,298]
      attributes[4]: Attribute[300,314] name="x1" value="475.01208" name[300,302] value[304,313]
      attributes[5]: Attribute[315,329] name="y1" value="29234.521" name[315,317] value[319,328]
      attributes[6]: Attribute[330,345] name="x2" value="-1343.6307" name[330,332] value[334,344]
      attributes[7]: Attribute[346,359] name="y2" value="29445.83" name[346,348] value[350,358]
    childNodes[4]: Text[361,364] value="\n  "
    childNodes[5]: Element[364,547] name="filter" name[365,371] content[488,538] startTag[364,488] endTag[538,547]
      attributes[0]: Attribute[372,378] name="id" value="c" name[372,374] value[376,377]
      attributes[1]: Attribute[379,419] name="style" value="color-interpolation-filters:sRGB" name[379,384] value[386,418]
      attributes[2]: Attribute[420,434] name="x" value="-0.2760295" name[420,421] value[423,433]
      attributes[3]: Attribute[435,452] name="width" value="1.5520591" name[435,440] value[442,451]
      attributes[4]: Attribute[453,468] name="y" value="-0.33142158" name[453,454] value[456,467]
      attributes[5]: Attribute[469,487] name="height" value="1.6628431" name[469,475] value[477,486]
      childNodes[0]: Text[488,493] value="\n    "
      childNodes[1]: Element[493,535] name="feGaussianBlur" selfClosing name[494,508] content[535,535] startTag[493,535]
        attributes: Attribute[509,533] name="stdDeviation" value="331.22039" name[509,521] value[523,532]
      childNodes[2]: Text[535,538] value="\n  "
    childNodes[6]: Text[547,550] value="\n  "
    childNodes[7]: Element[550,1171] name="g" name[551,552] content[617,1167] startTag[550,617] endTag[1167,1171]
      attributes: Attribute[553,616] name="transform" value="matrix(5.8862959,0,0,5.8862959,-228.3949,1414.6785)" name[553,562] value[564,615]
      childNodes[0]: Text[617,622] value="\n    "
      childNodes[1]: Element[622,1164] name="path" selfClosing name[623,627] content[1164,1164] startTag[622,1164]
        attributes[0]: Attribute[628,878] name="d" value="m 6416.0915,21026.021 c 496.2734,-430.162 1156.7926,-524.889 1495.2326,-581.643 1461.5227,-245.087 1539.467,2033.775 96.1224,2234.099 -524.6707,72.82 -1265.3758,450.675 -1679.5812,-402.754 -315.0174,-535.208 -91.5956,-1058.609 88.2262,-1249.702 z" name[628,629] value[631,877]
        attributes[1]: Attribute[879,1094] name="style" value="opacity:1;fill:url(#linearGradient3520);fill-opacity:1;stroke:none;stroke-width:16.60000038;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:4;stroke-dasharray:none;stroke-opacity:1;filter:url(#c)" name[879,884] value[886,1093]
        attributes[2]: Attribute[1095,1162] name="transform" value="matrix(0.07412091,0,0,0.07412091,-359.59058,-1695.4044)" name[1095,1104] value[1106,1161]
      childNodes[2]: Text[1164,1167] value="\n  "
    childNodes[8]: Text[1171,1172] value="\n"
```

## prints {"mode":"beautify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" width="1950.1315" height="1740.1298">
  <linearGradient id="a">
    <stop stop-color="#f00" offset="0"/>
  </linearGradient>
  <linearGradient
  id="linearGradient3520" href="#a" gradientUnits="userSpaceOnUse"
  gradientTransform="translate(7991.4092,-7484.0182)" x1="475.01208"
  y1="29234.521" x2="-1343.6307" y2="29445.83"
/>
  <filter
  id="c" style="color-interpolation-filters:sRGB" x="-0.2760295"
  width="1.5520591" y="-0.33142158" height="1.6628431"
>
    <feGaussianBlur stdDeviation="331.22039"/>
  </filter>
  <g transform="matrix(5.8862959,0,0,5.8862959,-228.3949,1414.6785)">
    <path
  d="m 6416.0915,21026.021 c 496.2734,-430.162 1156.7926,-524.889 1495.2326,-581.643 1461.5227,-245.087 1539.467,2033.775 96.1224,2234.099 -524.6707,72.82 -1265.3758,450.675 -1679.5812,-402.754 -315.0174,-535.208 -91.5956,-1058.609 88.2262,-1249.702 z"
  style="opacity:1;fill:url(#linearGradient3520);fill-opacity:1;stroke:none;stroke-width:16.60000038;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:4;stroke-dasharray:none;stroke-opacity:1;filter:url(#c)"
  transform="matrix(0.07412091,0,0,0.07412091,-359.59058,-1695.4044)"
/>
  </g>
</svg>
```

## prints {"mode":"minify","collapseWhitespace":true,"shortenSvgNumbers":true,"shortenSvgColors":true,"shortenSvgPathData":true,"cleanupSvgStructure":true,"sortAttributes":true,"renderEmbeddedSource":"builtin"}: code

```
<svg height="1740.1298" width="1950.1315" xmlns="http://www.w3.org/2000/svg"><linearGradient id="a"><stop offset="0" stop-color="red"/></linearGradient><linearGradient id="linearGradient3520" gradientTransform="translate(7991.4092,-7484.0182)" gradientUnits="userSpaceOnUse" href="#a" x1="475.01208" x2="-1343.6307" y1="29234.521" y2="29445.83"/><filter id="c" height="1.6628431" style="color-interpolation-filters:srgb" width="1.5520591" x="-.2760295" y="-.33142158"><feGaussianBlur stdDeviation="331.22039"/></filter><path style="opacity:1;fill:url(#linearGradient3520);fill-opacity:1;stroke:none;stroke-width:16.60000038;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:4;stroke-dasharray:none;stroke-opacity:1;filter:url(#c)" d="m6416.0915 21026.021c496.2734-430.162 1156.7926-524.889 1495.2326-581.643 1461.5227-245.087 1539.467 2033.775 96.1224 2234.099-524.6707 72.82-1265.3758 450.675-1679.5812-402.754-315.0174-535.208-91.5956-1058.609 88.2262-1249.702z" transform="matrix(5.8862959,0,0,5.8862959,-228.3949,1414.6785) matrix(.07412091 0 0 .07412091 -359.59058 -1695.4044)"/></svg>
```

## prints {"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" width="1950.1315" height="1740.1298">
  <linearGradient id="a">
    <stop stop-color="#f00" offset="0"/>
  </linearGradient>
  <linearGradient id="linearGradient3520" href="#a" gradientUnits="userSpaceOnUse" gradientTransform="translate(7991.4092,-7484.0182)" x1="475.01208" y1="29234.521" x2="-1343.6307" y2="29445.83"/>
  <filter id="c" style="color-interpolation-filters:sRGB" x="-0.2760295" width="1.5520591" y="-0.33142158" height="1.6628431">
    <feGaussianBlur stdDeviation="331.22039"/>
  </filter>
  <g transform="matrix(5.8862959,0,0,5.8862959,-228.3949,1414.6785)">
    <path d="m 6416.0915,21026.021 c 496.2734,-430.162 1156.7926,-524.889 1495.2326,-581.643 1461.5227,-245.087 1539.467,2033.775 96.1224,2234.099 -524.6707,72.82 -1265.3758,450.675 -1679.5812,-402.754 -315.0174,-535.208 -91.5956,-1058.609 88.2262,-1249.702 z" style="opacity:1;fill:url(#linearGradient3520);fill-opacity:1;stroke:none;stroke-width:16.60000038;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:4;stroke-dasharray:none;stroke-opacity:1;filter:url(#c)" transform="matrix(0.07412091,0,0,0.07412091,-359.59058,-1695.4044)"/>
  </g>
</svg>
```

## prints {"mode":"copy"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" width="1950.1315" height="1740.1298">
  <linearGradient id="a">
    <stop stop-color="#f00" offset="0"/>
  </linearGradient>
  <linearGradient id="linearGradient3520" href="#a" gradientUnits="userSpaceOnUse" gradientTransform="translate(7991.4092,-7484.0182)" x1="475.01208" y1="29234.521" x2="-1343.6307" y2="29445.83"/>
  <filter id="c" style="color-interpolation-filters:sRGB" x="-0.2760295" width="1.5520591" y="-0.33142158" height="1.6628431">
    <feGaussianBlur stdDeviation="331.22039"/>
  </filter>
  <g transform="matrix(5.8862959,0,0,5.8862959,-228.3949,1414.6785)">
    <path d="m 6416.0915,21026.021 c 496.2734,-430.162 1156.7926,-524.889 1495.2326,-581.643 1461.5227,-245.087 1539.467,2033.775 96.1224,2234.099 -524.6707,72.82 -1265.3758,450.675 -1679.5812,-402.754 -315.0174,-535.208 -91.5956,-1058.609 88.2262,-1249.702 z" style="opacity:1;fill:url(#linearGradient3520);fill-opacity:1;stroke:none;stroke-width:16.60000038;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:4;stroke-dasharray:none;stroke-opacity:1;filter:url(#c)" transform="matrix(0.07412091,0,0,0.07412091,-359.59058,-1695.4044)"/>
  </g>
</svg>

```
