## tokenizes: tokens

```
attr[5,7|9,16|8,9|16,17]" attr[18,27|29,36|28,29|36,37]" attr[38,43|45,71|44,45|71,72]" attr[73,80|82,95|81,82|95,96]" open[0,97|1,4] text[97,102] open[102,108|103,107] text[108,117] open[117,124|118,123] text[124,325] close[325,333|327,332] text[333,338] close[338,345|340,344] text[345,350] open[350,357|351,356] text[357,363] close[363,371|365,370] text[371,376] attr[382,384|386,389|385,386|389,390]" attr[391,396|398,403|397,398|403,404]" attr[405,410|412,415|411,412|415,416]" attr[417,423|425,430|424,425|430,431]" attr[432,434|436,441|435,436|441,442]" attr[443,445|447,452|446,447|452,453]" open[376,455|377,381|453,454]/ text[455,460] attr[466,471|473,478|472,473|478,479]" attr[480,481|483,630|482,483|630,631]" attr[632,641|643,666|642,643|666,667]" open[460,669|461,465|667,668]/ text[669,674] attr[682,687|689,694|688,689|694,695]" attr[696,698|700,704|699,700|704,705]" attr[706,708|710,715|709,710|715,716]" attr[717,718|720,724|719,720|724,725]" open[674,727|675,681|725,726]/ text[727,732] attr[740,745|747,752|746,747|752,753]" attr[754,756|758,763|757,758|763,764]" attr[765,767|769,775|768,769|775,776]" attr[777,778|780,784|779,780|784,785]" attr[786,795|797,836|796,797|836,837]" open[732,839|733,739|837,838]/ text[839,844] attr[852,857|859,864|858,859|864,865]" attr[866,868|870,875|869,870|875,876]" attr[877,879|881,887|880,881|887,888]" attr[889,890|892,896|891,892|896,897]" attr[898,907|909,949|908,909|949,950]" open[844,952|845,851|950,951]/ text[952,953] close[953,959|955,958] text[959,960] end=960
```

## parses: tree

```
Document[0,960]
  childNodes: Element[0,959] name="svg" name[1,4] content[97,953] startTag[0,97] endTag[953,959]
    attributes[0]: Attribute[5,17] name="id" value="Ebene_1" name[5,7] value[9,16]
    attributes[1]: Attribute[18,37] name="data-name" value="Ebene 1" name[18,27] value[29,36]
    attributes[2]: Attribute[38,72] name="xmlns" value="http://www.w3.org/2000/svg" name[38,43] value[45,71]
    attributes[3]: Attribute[73,96] name="viewBox" value="0 0 222 57.28" name[73,80] value[82,95]
    childNodes[0]: Text[97,102] value="\n    "
    childNodes[1]: Element[102,345] name="defs" name[103,107] content[108,338] startTag[102,108] endTag[338,345]
      childNodes[0]: Text[108,117] value="\n        "
      childNodes[1]: Element[117,333] name="style" name[118,123] content[124,325] startTag[117,124] endTag[325,333]
        childNodes: Text[124,325] value="\n            #id0 {\n                stroke: red;\n            }\n\n            .cls-1 {\n                fill: #37d0cd;\n            }\n\n            .cls-2{\n                fill: #fff;\n            }\n        "
      childNodes[2]: Text[333,338] value="\n    "
    childNodes[2]: Text[345,350] value="\n    "
    childNodes[3]: Element[350,371] name="title" name[351,356] content[357,363] startTag[350,357] endTag[363,371]
      childNodes: Text[357,363] value="button"
    childNodes[4]: Text[371,376] value="\n    "
    childNodes[5]: Element[376,455] name="rect" selfClosing name[377,381] content[455,455] startTag[376,455]
      attributes[0]: Attribute[382,390] name="id" value="id0" name[382,384] value[386,389]
      attributes[1]: Attribute[391,404] name="class" value="cls-1" name[391,396] value[398,403]
      attributes[2]: Attribute[405,416] name="width" value="222" name[405,410] value[412,415]
      attributes[3]: Attribute[417,431] name="height" value="57.28" name[417,423] value[425,430]
      attributes[4]: Attribute[432,442] name="rx" value="28.64" name[432,434] value[436,441]
      attributes[5]: Attribute[443,453] name="ry" value="28.64" name[443,445] value[447,452]
    childNodes[6]: Text[455,460] value="\n    "
    childNodes[7]: Element[460,669] name="path" selfClosing name[461,465] content[669,669] startTag[460,669]
      attributes[0]: Attribute[466,479] name="class" value="cls-2" name[466,471] value[473,478]
      attributes[1]: Attribute[480,631] name="d" value="M312.75,168.66A2.15,2.15,0,0,1,311.2,165L316,160l-4.8-5a2.15,2.15,0,1,1,3.1-3l6.21,6.49a2.15,2.15,0,0,1,0,3L314.31,168a2.14,2.14,0,0,1-1.56.67Zm0,0" name[480,481] value[483,630]
      attributes[2]: Attribute[632,667] name="transform" value="translate(-119 -131.36)" name[632,641] value[643,666]
    childNodes[8]: Text[669,674] value="\n    "
    childNodes[9]: Element[674,727] name="circle" selfClosing name[675,681] content[727,727] startTag[674,727]
      attributes[0]: Attribute[682,695] name="class" value="cls-2" name[682,687] value[689,694]
      attributes[1]: Attribute[696,705] name="cx" value="33.5" name[696,698] value[700,704]
      attributes[2]: Attribute[706,716] name="cy" value="27.25" name[706,708] value[710,715]
      attributes[3]: Attribute[717,725] name="r" value="2.94" name[717,718] value[720,724]
    childNodes[10]: Text[727,732] value="\n    "
    childNodes[11]: Element[732,839] name="circle" selfClosing name[733,739] content[839,839] startTag[732,839]
      attributes[0]: Attribute[740,753] name="class" value="cls-2" name[740,745] value[747,752]
      attributes[1]: Attribute[754,764] name="cx" value="162.5" name[754,756] value[758,763]
      attributes[2]: Attribute[765,776] name="cy" value="158.61" name[765,767] value[769,775]
      attributes[3]: Attribute[777,785] name="r" value="2.94" name[777,778] value[780,784]
      attributes[4]: Attribute[786,837] name="transform" value="translate(-181.03 61.15) rotate(-52.89)" name[786,795] value[797,836]
    childNodes[12]: Text[839,844] value="\n    "
    childNodes[13]: Element[844,952] name="circle" selfClosing name[845,851] content[952,952] startTag[844,952]
      attributes[0]: Attribute[852,865] name="class" value="cls-2" name[852,857] value[859,864]
      attributes[1]: Attribute[866,876] name="cx" value="172.5" name[866,868] value[870,875]
      attributes[2]: Attribute[877,888] name="cy" value="158.61" name[877,879] value[881,887]
      attributes[3]: Attribute[889,897] name="r" value="2.94" name[889,890] value[892,896]
      attributes[4]: Attribute[898,950] name="transform" value="translate(-157.03 -75.67) rotate(-16.55)" name[898,907] value[909,949]
    childNodes[14]: Text[952,953] value="\n"
```

## prints {"mode":"beautify"}: code

```
<svg
  id="Ebene_1" data-name="Ebene 1" xmlns="http://www.w3.org/2000/svg"
  viewBox="0 0 222 57.28"
>
    <defs>
        <style>
            #id0 {
                stroke: red;
            }

            .cls-1 {
                fill: #37d0cd;
            }

            .cls-2{
                fill: #fff;
            }
        </style>
    </defs>
    <title>button</title>
    <rect id="id0" class="cls-1" width="222" height="57.28" rx="28.64" ry="28.64"/>
    <path
  class="cls-2"
  d="M312.75,168.66A2.15,2.15,0,0,1,311.2,165L316,160l-4.8-5a2.15,2.15,0,1,1,3.1-3l6.21,6.49a2.15,2.15,0,0,1,0,3L314.31,168a2.14,2.14,0,0,1-1.56.67Zm0,0"
  transform="translate(-119 -131.36)"
/>
    <circle class="cls-2" cx="33.5" cy="27.25" r="2.94"/>
    <circle
  class="cls-2" cx="162.5" cy="158.61" r="2.94"
  transform="translate(-181.03 61.15) rotate(-52.89)"
/>
    <circle
  class="cls-2" cx="172.5" cy="158.61" r="2.94"
  transform="translate(-157.03 -75.67) rotate(-16.55)"
/>
</svg>
```

## prints {"mode":"minify","collapseWhitespace":true,"shortenSvgPathData":true,"sortAttributes":true,"renderEmbeddedSource":"builtin"}: code

```
<svg id="Ebene_1" data-name="Ebene 1" viewBox="0 0 222 57.28" xmlns="http://www.w3.org/2000/svg"><defs><style>#id0{stroke:red}.cls-1{fill:#37d0cd}.cls-2{fill:#fff}</style></defs><title>button</title><rect class="cls-1" id="id0" height="57.28" rx="28.64" ry="28.64" width="222"/><path class="cls-2" transform="translate(-119 -131.36)" d="M312.75 168.66A2.15 2.15 0 01311.2 165l4.8-5-4.8-5a2.15 2.15 0 113.1-3l6.21 6.49a2.15 2.15 0 010 3l-6.2 6.51a2.14 2.14 0 01-1.56.67zm0 0"/><circle class="cls-2" cx="33.5" cy="27.25" r="2.94"/><circle class="cls-2" cx="162.5" cy="158.61" r="2.94" transform="translate(-181.03 61.15) rotate(-52.89)"/><circle class="cls-2" cx="172.5" cy="158.61" r="2.94" transform="translate(-157.03 -75.67) rotate(-16.55)"/></svg>
```

## prints {"mode":"minify"}: code

```
<svg id="Ebene_1" data-name="Ebene 1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 222 57.28">
    <defs>
        <style>
            #id0 {
                stroke: red;
            }

            .cls-1 {
                fill: #37d0cd;
            }

            .cls-2{
                fill: #fff;
            }
        </style>
    </defs>
    <title>button</title>
    <rect id="id0" class="cls-1" width="222" height="57.28" rx="28.64" ry="28.64"/>
    <path class="cls-2" d="M312.75,168.66A2.15,2.15,0,0,1,311.2,165L316,160l-4.8-5a2.15,2.15,0,1,1,3.1-3l6.21,6.49a2.15,2.15,0,0,1,0,3L314.31,168a2.14,2.14,0,0,1-1.56.67Zm0,0" transform="translate(-119 -131.36)"/>
    <circle class="cls-2" cx="33.5" cy="27.25" r="2.94"/>
    <circle class="cls-2" cx="162.5" cy="158.61" r="2.94" transform="translate(-181.03 61.15) rotate(-52.89)"/>
    <circle class="cls-2" cx="172.5" cy="158.61" r="2.94" transform="translate(-157.03 -75.67) rotate(-16.55)"/>
</svg>
```

## prints {"mode":"copy"}: code

```
<svg id="Ebene_1" data-name="Ebene 1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 222 57.28">
    <defs>
        <style>
            #id0 {
                stroke: red;
            }

            .cls-1 {
                fill: #37d0cd;
            }

            .cls-2{
                fill: #fff;
            }
        </style>
    </defs>
    <title>button</title>
    <rect id="id0" class="cls-1" width="222" height="57.28" rx="28.64" ry="28.64"/>
    <path class="cls-2" d="M312.75,168.66A2.15,2.15,0,0,1,311.2,165L316,160l-4.8-5a2.15,2.15,0,1,1,3.1-3l6.21,6.49a2.15,2.15,0,0,1,0,3L314.31,168a2.14,2.14,0,0,1-1.56.67Zm0,0" transform="translate(-119 -131.36)"/>
    <circle class="cls-2" cx="33.5" cy="27.25" r="2.94"/>
    <circle class="cls-2" cx="162.5" cy="158.61" r="2.94" transform="translate(-181.03 61.15) rotate(-52.89)"/>
    <circle class="cls-2" cx="172.5" cy="158.61" r="2.94" transform="translate(-157.03 -75.67) rotate(-16.55)"/>
</svg>

```
