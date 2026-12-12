## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" open[0,40|1,4] text[40,45] open[45,48|46,47] text[48,57] open[57,64|58,62|62,63]/ text[64,73] attr[79,80|82,83|81,82|83,84]" open[73,86|74,78|84,85]/ text[86,95] attr[101,102|104,111|103,104|111,112]" open[95,114|96,100|112,113]/ text[114,123] attr[129,130|132,143|131,132|143,144]" open[123,146|124,128|144,145]/ text[146,155] attr[161,162|164,172|163,164|172,173]" open[155,175|156,160|173,174]/ text[175,184] attr[190,191|193,206|192,193|206,207]" open[184,209|185,189|207,208]/ text[209,218] attr[224,225|227,240|226,227|240,241]" open[218,243|219,223|241,242]/ text[243,252] attr[258,259|261,273|260,261|273,274]" open[252,276|253,257|274,275]/ text[276,285] attr[291,292|294,304|293,294|304,305]" open[285,307|286,290|305,306]/ text[307,316] attr[322,323|325,354|324,325|354,355]" open[316,357|317,321|355,356]/ text[357,366] attr[372,373|375,454|374,375|454,455]" open[366,457|367,371|455,456]/ text[457,466] attr[472,473|475,475|474,475|475,476]" attr[477,489|491,499|490,491|499,500]" open[466,502|467,471|500,501]/ text[502,511] attr[517,518|520,520|519,520|520,521]" attr[522,532|534,542|533,534|542,543]" open[511,545|512,516|543,544]/ text[545,554] attr[560,561|563,570|562,563|570,571]" attr[572,584|586,594|585,586|594,595]" open[554,597|555,559|595,596]/ text[597,606] attr[612,613|615,622|614,615|622,623]" attr[624,634|636,644|635,636|644,645]" open[606,647|607,611|645,646]/ text[647,652] close[652,656|654,655] text[656,657] close[657,663|659,662] text[663,664] end=664
```

## parses: tree

```
Document[0,664]
  childNodes: Element[0,663] name="svg" name[1,4] content[40,657] startTag[0,40] endTag[657,663]
    attributes: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    childNodes[0]: Text[40,45] value="\n    "
    childNodes[1]: Element[45,656] name="g" name[46,47] content[48,652] startTag[45,48] endTag[652,656]
      childNodes[0]: Text[48,57] value="\n        "
      childNodes[1]: Element[57,64] name="path" selfClosing name[58,62] content[64,64] startTag[57,64]
      childNodes[2]: Text[64,73] value="\n        "
      childNodes[3]: Element[73,86] name="path" selfClosing name[74,78] content[86,86] startTag[73,86]
        attributes: Attribute[79,84] name="d" value="z" name[79,80] value[82,83]
      childNodes[4]: Text[86,95] value="\n        "
      childNodes[5]: Element[95,114] name="path" selfClosing name[96,100] content[114,114] startTag[95,114]
        attributes: Attribute[101,112] name="d" value="M 50 50" name[101,102] value[104,111]
      childNodes[6]: Text[114,123] value="\n        "
      childNodes[7]: Element[123,146] name="path" selfClosing name[124,128] content[146,146] startTag[123,146]
        attributes: Attribute[129,144] name="d" value="M 50 50 L 0" name[129,130] value[132,143]
      childNodes[8]: Text[146,155] value="\n        "
      childNodes[9]: Element[155,175] name="path" selfClosing name[156,160] content[175,175] startTag[155,175]
        attributes: Attribute[161,173] name="d" value="M1.25.75" name[161,162] value[164,172]
      childNodes[10]: Text[175,184] value="\n        "
      childNodes[11]: Element[184,209] name="path" selfClosing name[185,189] content[209,209] startTag[184,209]
        attributes: Attribute[190,207] name="d" value="M 50 50 20 20" name[190,191] value[193,206]
      childNodes[12]: Text[209,218] value="\n        "
      childNodes[13]: Element[218,243] name="path" selfClosing name[219,223] content[243,243] startTag[218,243]
        attributes: Attribute[224,241] name="d" value="M 50,50 20,20" name[224,225] value[227,240]
      childNodes[14]: Text[243,252] value="\n        "
      childNodes[15]: Element[252,276] name="path" selfClosing name[253,257] content[276,276] startTag[252,276]
        attributes: Attribute[258,274] name="d" value="M 50 50 H 10" name[258,259] value[261,273]
      childNodes[16]: Text[276,285] value="\n        "
      childNodes[17]: Element[285,307] name="path" selfClosing name[286,290] content[307,307] startTag[285,307]
        attributes: Attribute[291,305] name="d" value="M4.1.5.5.1" name[291,292] value[294,304]
      childNodes[18]: Text[307,316] value="\n        "
      childNodes[19]: Element[316,357] name="path" selfClosing name[317,321] content[357,357] startTag[316,357]
        attributes: Attribute[322,355] name="d" value="M10.77.45c-.19-.2-.51-.2-.7 0" name[322,323] value[325,354]
      childNodes[20]: Text[357,366] value="\n        "
      childNodes[21]: Element[366,457] name="path" selfClosing name[367,371] content[457,457] startTag[366,457]
        attributes: Attribute[372,455] name="d" value="M 6.39441613e-11,8.00287799 C2.85816855e-11,3.58301052 3.5797863,0 8.00005106,0" name[372,373] value[375,454]
      childNodes[22]: Text[457,466] value="\n        "
      childNodes[23]: Element[466,502] name="path" selfClosing name[467,471] content[502,502] startTag[466,502]
        attributes[0]: Attribute[472,476] name="d" name[472,473] value[475,475]
        attributes[1]: Attribute[477,500] name="marker-start" value="url(#id)" name[477,489] value[491,499]
      childNodes[24]: Text[502,511] value="\n        "
      childNodes[25]: Element[511,545] name="path" selfClosing name[512,516] content[545,545] startTag[511,545]
        attributes[0]: Attribute[517,521] name="d" name[517,518] value[520,520]
        attributes[1]: Attribute[522,543] name="marker-end" value="url(#id)" name[522,532] value[534,542]
      childNodes[26]: Text[545,554] value="\n        "
      childNodes[27]: Element[554,597] name="path" selfClosing name[555,559] content[597,597] startTag[554,597]
        attributes[0]: Attribute[560,571] name="d" value="M 50 50" name[560,561] value[563,570]
        attributes[1]: Attribute[572,595] name="marker-start" value="url(#id)" name[572,584] value[586,594]
      childNodes[28]: Text[597,606] value="\n        "
      childNodes[29]: Element[606,647] name="path" selfClosing name[607,611] content[647,647] startTag[606,647]
        attributes[0]: Attribute[612,623] name="d" value="M 50 50" name[612,613] value[615,622]
        attributes[1]: Attribute[624,645] name="marker-end" value="url(#id)" name[624,634] value[636,644]
      childNodes[30]: Text[647,652] value="\n    "
    childNodes[2]: Text[656,657] value="\n"
```

## prints {"mode":"beautify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
    <g>
        <path/>
        <path d="z"/>
        <path d="M 50 50"/>
        <path d="M 50 50 L 0"/>
        <path d="M1.25.75"/>
        <path d="M 50 50 20 20"/>
        <path d="M 50,50 20,20"/>
        <path d="M 50 50 H 10"/>
        <path d="M4.1.5.5.1"/>
        <path d="M10.77.45c-.19-.2-.51-.2-.7 0"/>
        <path
  d="M 6.39441613e-11,8.00287799 C2.85816855e-11,3.58301052 3.5797863,0 8.00005106,0"
/>
        <path d="" marker-start="url(#id)"/>
        <path d="" marker-end="url(#id)"/>
        <path d="M 50 50" marker-start="url(#id)"/>
        <path d="M 50 50" marker-end="url(#id)"/>
    </g>
</svg>
```

## prints {"mode":"minify","collapseWhitespace":true,"shortenSvgPathData":true,"cleanupSvgStructure":true,"removeEmptyAttributes":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><path/><path d="z"/><path d="M50 50"/><path d="M 50 50 L 0"/><path d="M1.25.75"/><path d="M50 50"/><path d="M50 50"/><path d="M50 50"/><path d="M4.1.5"/><path d="M10.77.45c-.19-.2-.51-.2-.7 0"/><path d="M6.39441613e-11 8.00287799C2.85816855e-11 3.58301052 3.5797863 0 8.00005106 0"/><path marker-start="url(#id)"/><path marker-end="url(#id)"/><path d="M50 50" marker-start="url(#id)"/><path d="M50 50" marker-end="url(#id)"/></svg>
```

## prints {"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
    <g>
        <path/>
        <path d="z"/>
        <path d="M 50 50"/>
        <path d="M 50 50 L 0"/>
        <path d="M1.25.75"/>
        <path d="M 50 50 20 20"/>
        <path d="M 50,50 20,20"/>
        <path d="M 50 50 H 10"/>
        <path d="M4.1.5.5.1"/>
        <path d="M10.77.45c-.19-.2-.51-.2-.7 0"/>
        <path d="M 6.39441613e-11,8.00287799 C2.85816855e-11,3.58301052 3.5797863,0 8.00005106,0"/>
        <path d="" marker-start="url(#id)"/>
        <path d="" marker-end="url(#id)"/>
        <path d="M 50 50" marker-start="url(#id)"/>
        <path d="M 50 50" marker-end="url(#id)"/>
    </g>
</svg>
```

## prints {"mode":"copy"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
    <g>
        <path/>
        <path d="z"/>
        <path d="M 50 50"/>
        <path d="M 50 50 L 0"/>
        <path d="M1.25.75"/>
        <path d="M 50 50 20 20"/>
        <path d="M 50,50 20,20"/>
        <path d="M 50 50 H 10"/>
        <path d="M4.1.5.5.1"/>
        <path d="M10.77.45c-.19-.2-.51-.2-.7 0"/>
        <path d="M 6.39441613e-11,8.00287799 C2.85816855e-11,3.58301052 3.5797863,0 8.00005106,0"/>
        <path d="" marker-start="url(#id)"/>
        <path d="" marker-end="url(#id)"/>
        <path d="M 50 50" marker-start="url(#id)"/>
        <path d="M 50 50" marker-end="url(#id)"/>
    </g>
</svg>

```
