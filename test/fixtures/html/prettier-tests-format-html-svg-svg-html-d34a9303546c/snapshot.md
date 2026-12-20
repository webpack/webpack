## tokenizes: tokens

```
doctype[0,15|10,14|-1,-1|-1,-1] text[15,16] open[16,22|17,21] text[22,25] open[25,31|26,30] text[31,36] open[36,43|37,42] text[43,46] close[46,54|48,53] text[54,57] close[57,64|59,63] text[64,67] open[67,73|68,72] text[73,78] attr[83,88|90,93|89,90|93,94]" attr[95,101|103,106|102,103|106,107]" open[78,108|79,82] text[108,115] attr[123,125|127,129|126,127|129,130]" attr[131,133|135,137|134,135|137,138]" attr[139,140|142,144|141,142|144,145]" attr[146,152|154,159|153,154|159,160]" attr[161,173|175,176|174,175|176,177]" attr[178,182|184,190|183,184|190,191]" open[115,194|116,122|192,193]/ text[194,199] close[199,205|201,204] text[205,208] close[208,215|210,214] text[215,216] close[216,223|218,222] text[223,225] attr[230,237|239,250|238,239|250,251]" attr[252,257|259,285|258,259|285,286]" open[225,287|226,229] text[287,288] open[288,296|289,293|294,295]/ text[296,300] open[300,303|301,302] text[303,306] open[306,309|307,308] attr[318,324|326,351|325,326|351,352]" open[309,355|310,317|353,354]/ text[355,362] open[362,368|363,367] text[368,376] close[376,383|378,382] close[383,387|385,386] text[387,390] close[390,394|392,393] text[394,398] comment[398,448|402,445|398,402]<!-- text[448,451] attr[466,467|469,471|468,469|471,472]" attr[473,474|476,478|475,476|478,479]" attr[480,485|487,490|486,487|490,491]" attr[492,498|500,503|499,500|503,504]" open[451,505|452,465] text[505,510] comment[510,661|514,658|510,514]<!-- text[661,666] attr[671,676|678,706|677,678|706,707]" open[666,708|667,670] text[708,713] open[713,716|714,715] text[716,729] close[729,733|731,732] text[733,740] open[740,746|741,745] text[746,767] close[767,774|769,773] text[774,779] close[779,785|781,784] text[785,788] close[788,804|790,803] text[804,805] close[805,811|807,810] text[811,812] end=812
```

## parses: tree

```
Document[0,812]
  childNodes[0]: Doctype[0,15] name="html"
  childNodes[1]: Element[16,812] name="html" name[17,21] content[22,812] startTag[16,22]
    childNodes[0]: Element[25,57] name="head" name[26,30] content[31,57] startTag[25,31]
      childNodes[0]: Text[31,36] value="\n    "
      childNodes[1]: Element[36,54] name="title" name[37,42] content[43,46] startTag[36,43] endTag[46,54]
        childNodes: Text[43,46] value="SVG"
      childNodes[2]: Text[54,57] value="\n  "
    childNodes[1]: Text[64,67] value="\n  "
    childNodes[2]: Element[67,812] name="body" name[68,72] content[73,812] startTag[67,73]
      childNodes[0]: Text[73,78] value="\n    "
      childNodes[1]: Element[78,205] name="svg" svg name[79,82] content[108,199] startTag[78,108] endTag[199,205]
        attributes[0]: Attribute[83,94] name="width" value="100" name[83,88] value[90,93]
        attributes[1]: Attribute[95,107] name="height" value="100" name[95,101] value[103,106]
        childNodes[0]: Text[108,115] value="\n      "
        childNodes[1]: Element[115,194] name="circle" svg selfClosing name[116,122] content[194,194] startTag[115,194]
          attributes[0]: Attribute[123,130] name="cx" value="50" name[123,125] value[127,129]
          attributes[1]: Attribute[131,138] name="cy" value="50" name[131,133] value[135,137]
          attributes[2]: Attribute[139,145] name="r" value="40" name[139,140] value[142,144]
          attributes[3]: Attribute[146,160] name="stroke" value="green" name[146,152] value[154,159]
          attributes[4]: Attribute[161,177] name="stroke-width" value="4" name[161,173] value[175,176]
          attributes[5]: Attribute[178,191] name="fill" value="yellow" name[178,182] value[184,190]
        childNodes[2]: Text[194,199] value="\n    "
      childNodes[2]: Text[205,225] value="\n  \n\n\n"
      childNodes[3]: Element[225,811] name="svg" svg name[226,229] content[287,805] startTag[225,287] endTag[805,811]
        attributes[0]: Attribute[230,251] name="viewBox" value="0 0 200 200" name[230,237] value[239,250]
        attributes[1]: Attribute[252,286] name="xmlns" value="http://www.w3.org/2000/svg" name[252,257] value[259,285]
        childNodes[0]: Text[287,288] value="\n"
        childNodes[1]: Element[288,296] name="defs" svg selfClosing name[289,293] content[296,296] startTag[288,296]
        childNodes[2]: Text[296,300] value=" \n\n "
        childNodes[3]: Element[300,394] name="g" svg name[301,302] content[303,390] startTag[300,303] endTag[390,394]
          childNodes[0]: Text[303,306] value="\n  "
          childNodes[1]: Element[306,387] name="g" svg name[307,308] content[309,383] startTag[306,309] endTag[383,387]
            childNodes[0]: Element[309,355] name="polygon" svg selfClosing name[310,317] content[355,355] startTag[309,355]
              attributes: Attribute[318,352] name="points" value="5,5 195,10 185,185 10,195" name[318,324] value[326,351]
            childNodes[1]: Text[355,362] value="\n      "
            childNodes[2]: Element[362,383] name="text" svg name[363,367] content[368,376] startTag[362,368] endTag[376,383]
              childNodes: Text[368,376] value="    Text"
          childNodes[2]: Text[387,390] value="\n  "
        childNodes[4]: Text[394,398] value="\n\n  "
        childNodes[5]: Comment[398,448] value=" Common use case: embed HTML text into SVG "
        childNodes[6]: Text[448,451] value="\n  "
        childNodes[7]: Element[451,804] name="foreignObject" svg name[452,465] content[505,804] startTag[451,505]
          attributes[0]: Attribute[466,472] name="x" value="20" name[466,467] value[469,471]
          attributes[1]: Attribute[473,479] name="y" value="20" name[473,474] value[476,478]
          attributes[2]: Attribute[480,491] name="width" value="160" name[480,485] value[487,490]
          attributes[3]: Attribute[492,504] name="height" value="160" name[492,498] value[500,503]
          childNodes[0]: Text[505,510] value="\n    "
          childNodes[1]: Comment[510,661] value="\n      In the context of SVG embeded into HTML, the XHTML namespace could be avoided, but it is mandatory in the context of an SVG document\n    "
          childNodes[2]: Text[661,666] value="\n    "
          childNodes[3]: Element[666,785] name="div" name[667,670] content[708,779] startTag[666,708] endTag[779,785]
            attributes: Attribute[671,707] name="xmlns" value="http://www.w3.org/1999/xhtml" name[671,676] value[678,706]
            childNodes[0]: Text[708,713] value="\n    "
            childNodes[1]: Element[713,733] name="p" name[714,715] content[716,729] startTag[713,716] endTag[729,733]
              childNodes: Text[716,729] value="\n  123\n      "
            childNodes[2]: Text[733,740] value="\n      "
            childNodes[3]: Element[740,774] name="span" name[741,745] content[746,767] startTag[740,746] endTag[767,774]
              childNodes: Text[746,767] value="\n        123\n        "
            childNodes[4]: Text[774,779] value="\n    "
          childNodes[4]: Text[785,788] value="\n  "
        childNodes[8]: Text[804,805] value="\n"
      childNodes[4]: Text[811,812] value="\n"
```

## parses: errors

```
warning[225,287]:expected-eof-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<!doctype html>
<html><head>
    <title>SVG</title>
  </head>
  <body>
    <svg width="100" height="100">
      <circle cx="50" cy="50" r="40" stroke="green" stroke-width="4" fill="yellow" />
    </svg>
  


<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
<defs /> 

 <g>
  <g><polygon points="5,5 195,10 185,185 10,195" />
      <text>    Text</text></g>
  </g>

  <!-- Common use case: embed HTML text into SVG -->
  <foreignObject x="20" y="20" width="160" height="160">
    <!--
      In the context of SVG embeded into HTML, the XHTML namespace could be avoided, but it is mandatory in the context of an SVG document
    -->
    <div xmlns="http://www.w3.org/1999/xhtml">
    <p>
  123
      </p>
      <span>
        123
        </span>
    </div>
  </foreignObject>
</svg>
</body></html>
```

## prints {"mode":"minify"}: code

```
<!doctype html><head><title>SVG</title></head><body>
    <svg width=100 height=100>
      <circle cx=50 cy=50 r=40 stroke=green stroke-width=4 fill=yellow />
    </svg>
  


<svg viewBox="0 0 200 200" xmlns=http://www.w3.org/2000/svg>
<defs/> 

 <g>
  <g><polygon points="5,5 195,10 185,185 10,195"/>
      <text>    Text</text></g>
  </g>

  
  <foreignObject x=20 y=20 width=160 height=160>
    
    <div xmlns=http://www.w3.org/1999/xhtml>
    <p>
  123
      </p>
      <span>
        123
        </span>
    </div>
  </foreignObject>
</svg>
</body></html>
```

## prints {"mode":"copy"}: code

```
<!DOCTYPE html>
<html>
  <head>
    <title>SVG</title>
  </head>
  <body>
    <svg width="100" height="100">
      <circle cx="50" cy="50" r="40" stroke="green" stroke-width="4" fill="yellow" />
    </svg>
  </body>
</html>

<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
<defs /> 

 <g>
  <g><polygon points="5,5 195,10 185,185 10,195" />
      <text>    Text</text></g>
  </g>

  <!-- Common use case: embed HTML text into SVG -->
  <foreignObject x="20" y="20" width="160" height="160">
    <!--
      In the context of SVG embeded into HTML, the XHTML namespace could be avoided, but it is mandatory in the context of an SVG document
    -->
    <div xmlns="http://www.w3.org/1999/xhtml">
    <p>
  123
      </p>
      <span>
        123
        </span>
    </div>
  </foreignObject>
</svg>

```
