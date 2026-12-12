## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" attr[40,51|53,81|52,53|81,82]" attr[83,90|92,95|91,92|95,96]" attr[97,104|106,117|105,106|117,118]" open[0,119|1,4] text[119,122] open[122,128|123,127] text[128,133] attr[139,141|143,144|142,143|144,145]" attr[146,147|149,392|148,149|392,393]" open[133,395|134,138|393,394]/ text[395,400] attr[406,408|410,411|409,410|411,412]" attr[413,414|416,659|415,416|659,660]" open[400,662|401,405|660,661]/ text[662,667] attr[677,679|681,682|680,681|682,683]" open[667,684|668,676] text[684,691] attr[696,706|708,710|707,708|710,711]" attr[712,717|719,723|718,719|723,724]" attr[725,731|733,737|732,733|737,738]" attr[739,747|749,756|748,749|756,757]" open[691,759|692,695|757,758]/ text[759,764] close[764,775|766,774] text[775,778] close[778,785|780,784] text[785,788] attr[791,800|802,835|801,802|835,836]" open[788,837|789,790] text[837,842] attr[847,857|859,861|858,859|861,862]" attr[863,868|870,874|869,870|874,875]" attr[876,882|884,888|883,884|888,889]" attr[890,894|896,900|895,896|900,901]" attr[902,911|913,920|912,913|920,921]" attr[922,931|933,940|932,933|940,941]" attr[942,950|952,959|951,952|959,960]" open[842,962|843,846|960,961]/ text[962,967] attr[973,977|979,983|978,979|983,984]" attr[985,991|993,1000|992,993|1000,1001]" attr[1002,1019|1021,1025|1020,1021|1025,1026]" attr[1027,1039|1041,1046|1040,1041|1046,1047]" attr[1048,1049|1051,1294|1050,1051|1294,1295]" attr[1296,1305|1307,1314|1306,1307|1314,1315]" open[967,1317|968,972|1315,1316]/ text[1317,1320] close[1320,1324|1322,1323] text[1324,1325] close[1325,1331|1327,1330] text[1331,1332] end=1332
```

## parses: tree

```
Document[0,1332]
  childNodes: Element[0,1331] name="svg" name[1,4] content[119,1325] startTag[0,119] endTag[1325,1331]
    attributes[0]: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    attributes[1]: Attribute[40,82] name="xmlns:xlink" value="http://www.w3.org/1999/xlink" name[40,51] value[53,81]
    attributes[2]: Attribute[83,96] name="version" value="1.0" name[83,90] value[92,95]
    attributes[3]: Attribute[97,118] name="viewBox" value="0 0 400 360" name[97,104] value[106,117]
    childNodes[0]: Text[119,122] value="\n  "
    childNodes[1]: Element[122,785] name="defs" name[123,127] content[128,778] startTag[122,128] endTag[778,785]
      childNodes[0]: Text[128,133] value="\n    "
      childNodes[1]: Element[133,395] name="path" selfClosing name[134,138] content[395,395] startTag[133,395]
        attributes[0]: Attribute[139,145] name="id" value="a" name[139,141] value[143,144]
        attributes[1]: Attribute[146,393] name="d" value="M51.94 428.2c14.5-32.39 36.88-59.5 64.38-81.96 13.76-11.23 65.04-24.09 73.86-16.58 9.45 8.06 13.45 26.18 5.53 38.45-1.23 1.9-37.38 26.83-39.1 28.32-2.19 1.9-38.65 17.58-43.76 19.51-14.02 5.28-29.47 10.43-44.31 12.71-3.19.5-14.98 3.85-16.6-.45z" name[146,147] value[149,392]
      childNodes[2]: Text[395,400] value="\n    "
      childNodes[3]: Element[400,662] name="path" selfClosing name[401,405] content[662,662] startTag[400,662]
        attributes[0]: Attribute[406,412] name="id" value="b" name[406,408] value[410,411]
        attributes[1]: Attribute[413,660] name="d" value="M51.94 428.2c14.5-32.39 36.88-59.5 64.38-81.96 13.76-11.23 65.04-24.09 73.86-16.58 9.45 8.06 13.45 26.18 5.53 38.45-1.23 1.9-37.38 26.83-39.1 28.32-2.19 1.9-38.65 17.58-43.76 19.51-14.02 5.28-29.47 10.43-44.31 12.71-3.19.5-14.98 3.85-16.6-.45z" name[413,414] value[416,659]
      childNodes[4]: Text[662,667] value="\n    "
      childNodes[5]: Element[667,775] name="clipPath" name[668,676] content[684,764] startTag[667,684] endTag[764,775]
        attributes: Attribute[677,683] name="id" value="c" name[677,679] value[681,682]
        childNodes[0]: Text[684,691] value="\n      "
        childNodes[1]: Element[691,759] name="use" selfClosing name[692,695] content[759,759] startTag[691,759]
          attributes[0]: Attribute[696,711] name="xlink:href" value="#b" name[696,706] value[708,710]
          attributes[1]: Attribute[712,724] name="width" value="100%" name[712,717] value[719,723]
          attributes[2]: Attribute[725,738] name="height" value="100%" name[725,731] value[733,737]
          attributes[3]: Attribute[739,757] name="overflow" value="visible" name[739,747] value[749,756]
        childNodes[2]: Text[759,764] value="\n    "
      childNodes[6]: Text[775,778] value="\n  "
    childNodes[2]: Text[785,788] value="\n  "
    childNodes[3]: Element[788,1324] name="g" name[789,790] content[837,1320] startTag[788,837] endTag[1320,1324]
      attributes: Attribute[791,836] name="transform" value="matrix(.491 0 0 .491 10.63 63.15)" name[791,800] value[802,835]
      childNodes[0]: Text[837,842] value="\n    "
      childNodes[1]: Element[842,962] name="use" selfClosing name[843,846] content[962,962] startTag[842,962]
        attributes[0]: Attribute[847,862] name="xlink:href" value="#b" name[847,857] value[859,861]
        attributes[1]: Attribute[863,875] name="width" value="100%" name[863,868] value[870,874]
        attributes[2]: Attribute[876,889] name="height" value="100%" name[876,882] value[884,888]
        attributes[3]: Attribute[890,901] name="fill" value="#fff" name[890,894] value[896,900]
        attributes[4]: Attribute[902,921] name="fill-rule" value="evenodd" name[902,911] value[913,920]
        attributes[5]: Attribute[922,941] name="clip-rule" value="evenodd" name[922,931] value[933,940]
        attributes[6]: Attribute[942,960] name="overflow" value="visible" name[942,950] value[952,959]
      childNodes[2]: Text[962,967] value="\n    "
      childNodes[3]: Element[967,1317] name="path" selfClosing name[968,972] content[1317,1317] startTag[967,1317]
        attributes[0]: Attribute[973,984] name="fill" value="none" name[973,977] value[979,983]
        attributes[1]: Attribute[985,1001] name="stroke" value="#c8cacc" name[985,991] value[993,1000]
        attributes[2]: Attribute[1002,1026] name="stroke-miterlimit" value="3.86" name[1002,1019] value[1021,1025]
        attributes[3]: Attribute[1027,1047] name="stroke-width" value="66.34" name[1027,1039] value[1041,1046]
        attributes[4]: Attribute[1048,1295] name="d" value="M48.33 412.36c14.5-32.39 36.89-59.5 64.39-81.96 13.75-11.23 65.03-24.09 73.85-16.58 9.45 8.06 13.45 26.18 5.53 38.45-1.22 1.9-37.38 26.83-39.09 28.32-2.2 1.9-38.65 17.58-43.77 19.51-14.01 5.28-29.47 10.44-44.3 12.71-3.2.5-14.99 3.85-16.61-.45z" name[1048,1049] value[1051,1294]
        attributes[5]: Attribute[1296,1315] name="clip-path" value="url(#c)" name[1296,1305] value[1307,1314]
      childNodes[4]: Text[1317,1320] value="\n  "
    childNodes[4]: Text[1324,1325] value="\n"
```

## prints {"mode":"beautify"}: code

```
<svg
  xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink"
  version="1.0" viewBox="0 0 400 360"
>
  <defs>
    <path
  id="a"
  d="M51.94 428.2c14.5-32.39 36.88-59.5 64.38-81.96 13.76-11.23 65.04-24.09 73.86-16.58 9.45 8.06 13.45 26.18 5.53 38.45-1.23 1.9-37.38 26.83-39.1 28.32-2.19 1.9-38.65 17.58-43.76 19.51-14.02 5.28-29.47 10.43-44.31 12.71-3.19.5-14.98 3.85-16.6-.45z"
/>
    <path
  id="b"
  d="M51.94 428.2c14.5-32.39 36.88-59.5 64.38-81.96 13.76-11.23 65.04-24.09 73.86-16.58 9.45 8.06 13.45 26.18 5.53 38.45-1.23 1.9-37.38 26.83-39.1 28.32-2.19 1.9-38.65 17.58-43.76 19.51-14.02 5.28-29.47 10.43-44.31 12.71-3.19.5-14.98 3.85-16.6-.45z"
/>
    <clipPath id="c">
      <use xlink:href="#b" width="100%" height="100%" overflow="visible"/>
    </clipPath>
  </defs>
  <g transform="matrix(.491 0 0 .491 10.63 63.15)">
    <use
  xlink:href="#b" width="100%" height="100%" fill="#fff" fill-rule="evenodd"
  clip-rule="evenodd" overflow="visible"
/>
    <path
  fill="none" stroke="#c8cacc" stroke-miterlimit="3.86" stroke-width="66.34"
  d="M48.33 412.36c14.5-32.39 36.89-59.5 64.39-81.96 13.75-11.23 65.03-24.09 73.85-16.58 9.45 8.06 13.45 26.18 5.53 38.45-1.22 1.9-37.38 26.83-39.09 28.32-2.2 1.9-38.65 17.58-43.77 19.51-14.01 5.28-29.47 10.44-44.3 12.71-3.2.5-14.99 3.85-16.61-.45z"
  clip-path="url(#c)"
/>
  </g>
</svg>
```

## prints {"mode":"minify","collapseWhitespace":true,"cleanupSvgStructure":true,"sortAttributes":true}: code

```
<svg viewBox="0 0 400 360" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink"><defs><path d="M51.94 428.2c14.5-32.39 36.88-59.5 64.38-81.96 13.76-11.23 65.04-24.09 73.86-16.58 9.45 8.06 13.45 26.18 5.53 38.45-1.23 1.9-37.38 26.83-39.1 28.32-2.19 1.9-38.65 17.58-43.76 19.51-14.02 5.28-29.47 10.43-44.31 12.71-3.19.5-14.98 3.85-16.6-.45z" id="a"/><path d="M51.94 428.2c14.5-32.39 36.88-59.5 64.38-81.96 13.76-11.23 65.04-24.09 73.86-16.58 9.45 8.06 13.45 26.18 5.53 38.45-1.23 1.9-37.38 26.83-39.1 28.32-2.19 1.9-38.65 17.58-43.76 19.51-14.02 5.28-29.47 10.43-44.31 12.71-3.19.5-14.98 3.85-16.6-.45z" id="b"/><clipPath id="c"><use height="100%" overflow="visible" width="100%" xlink:href="#b"/></clipPath></defs><g transform="matrix(.491 0 0 .491 10.63 63.15)"><use fill="#fff" height="100%" overflow="visible" width="100%" xlink:href="#b" clip-rule="evenodd" fill-rule="evenodd"/><path d="M48.33 412.36c14.5-32.39 36.89-59.5 64.39-81.96 13.75-11.23 65.03-24.09 73.85-16.58 9.45 8.06 13.45 26.18 5.53 38.45-1.22 1.9-37.38 26.83-39.09 28.32-2.2 1.9-38.65 17.58-43.77 19.51-14.01 5.28-29.47 10.44-44.3 12.71-3.2.5-14.99 3.85-16.61-.45z" fill="none" clip-path="url(#c)" stroke="#c8cacc" stroke-miterlimit="3.86" stroke-width="66.34"/></g></svg>
```

## prints {"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" version="1.0" viewBox="0 0 400 360">
  <defs>
    <path id="a" d="M51.94 428.2c14.5-32.39 36.88-59.5 64.38-81.96 13.76-11.23 65.04-24.09 73.86-16.58 9.45 8.06 13.45 26.18 5.53 38.45-1.23 1.9-37.38 26.83-39.1 28.32-2.19 1.9-38.65 17.58-43.76 19.51-14.02 5.28-29.47 10.43-44.31 12.71-3.19.5-14.98 3.85-16.6-.45z"/>
    <path id="b" d="M51.94 428.2c14.5-32.39 36.88-59.5 64.38-81.96 13.76-11.23 65.04-24.09 73.86-16.58 9.45 8.06 13.45 26.18 5.53 38.45-1.23 1.9-37.38 26.83-39.1 28.32-2.19 1.9-38.65 17.58-43.76 19.51-14.02 5.28-29.47 10.43-44.31 12.71-3.19.5-14.98 3.85-16.6-.45z"/>
    <clipPath id="c">
      <use xlink:href="#b" width="100%" height="100%" overflow="visible"/>
    </clipPath>
  </defs>
  <g transform="matrix(.491 0 0 .491 10.63 63.15)">
    <use xlink:href="#b" width="100%" height="100%" fill="#fff" fill-rule="evenodd" clip-rule="evenodd" overflow="visible"/>
    <path fill="none" stroke="#c8cacc" stroke-miterlimit="3.86" stroke-width="66.34" d="M48.33 412.36c14.5-32.39 36.89-59.5 64.39-81.96 13.75-11.23 65.03-24.09 73.85-16.58 9.45 8.06 13.45 26.18 5.53 38.45-1.22 1.9-37.38 26.83-39.09 28.32-2.2 1.9-38.65 17.58-43.77 19.51-14.01 5.28-29.47 10.44-44.3 12.71-3.2.5-14.99 3.85-16.61-.45z" clip-path="url(#c)"/>
  </g>
</svg>
```

## prints {"mode":"copy"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" version="1.0" viewBox="0 0 400 360">
  <defs>
    <path id="a" d="M51.94 428.2c14.5-32.39 36.88-59.5 64.38-81.96 13.76-11.23 65.04-24.09 73.86-16.58 9.45 8.06 13.45 26.18 5.53 38.45-1.23 1.9-37.38 26.83-39.1 28.32-2.19 1.9-38.65 17.58-43.76 19.51-14.02 5.28-29.47 10.43-44.31 12.71-3.19.5-14.98 3.85-16.6-.45z"/>
    <path id="b" d="M51.94 428.2c14.5-32.39 36.88-59.5 64.38-81.96 13.76-11.23 65.04-24.09 73.86-16.58 9.45 8.06 13.45 26.18 5.53 38.45-1.23 1.9-37.38 26.83-39.1 28.32-2.19 1.9-38.65 17.58-43.76 19.51-14.02 5.28-29.47 10.43-44.31 12.71-3.19.5-14.98 3.85-16.6-.45z"/>
    <clipPath id="c">
      <use xlink:href="#b" width="100%" height="100%" overflow="visible"/>
    </clipPath>
  </defs>
  <g transform="matrix(.491 0 0 .491 10.63 63.15)">
    <use xlink:href="#b" width="100%" height="100%" fill="#fff" fill-rule="evenodd" clip-rule="evenodd" overflow="visible"/>
    <path fill="none" stroke="#c8cacc" stroke-miterlimit="3.86" stroke-width="66.34" d="M48.33 412.36c14.5-32.39 36.89-59.5 64.39-81.96 13.75-11.23 65.03-24.09 73.85-16.58 9.45 8.06 13.45 26.18 5.53 38.45-1.22 1.9-37.38 26.83-39.09 28.32-2.2 1.9-38.65 17.58-43.77 19.51-14.01 5.28-29.47 10.44-44.3 12.71-3.2.5-14.99 3.85-16.61-.45z" clip-path="url(#c)"/>
  </g>
</svg>

```
