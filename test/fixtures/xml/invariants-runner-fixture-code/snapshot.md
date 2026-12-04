## tokenizes: tokens

```
length 3455, sha256 79202089fd366a6b
attr[5,10|12,38|11,12|38,39]" open[0,40|1,4] open[40,47|41,46] text[47,62] close[62,70|64,69] attr[78,79|81,82|80,81|82,83]" attr[84,89|91,101|90,91|101,102]" open[70,104|71,77|102,103]/ attr[112,113|
…
n[1040,1075|1041,1047|1073,1074]/ attr[1083,1084|1086,1088|1085,1086|1088,1089]" attr[1090,1095|1097,1107|1096,1097|1107,1108]" open[1075,1110|1076,1082|1108,1109]/ close[1110,1116|1112,1115] end=1116
```

## parses: tree

```
length 9472, sha256 2054eb1411954808
Document[0,1116]
  childNodes: Element[0,1116] name="svg" name[1,4] content[40,1110] startTag[0,40] endTag[1110,1116]
    attributes: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" na
…
     attributes[0]: Attribute[1083,1089] name="r" value="29" name[1083,1084] value[1086,1088]
      attributes[1]: Attribute[1090,1108] name="style" value="fill: blue" name[1090,1095] value[1097,1107]
```

## prints {"xml":true,"mode":"minify"}: code

```
length 1116, sha256 baf8e413fded5819
<svg xmlns="http://www.w3.org/2000/svg"><style>c { fill: red }</style><circle r="0" style="fill: blue"/><circle r="1" style="fill: blue"/><circle r="2" style="fill: blue"/><circle r="3" style="fill: b
…
tyle="fill: blue"/><circle r="25" style="fill: blue"/><circle r="26" style="fill: blue"/><circle r="27" style="fill: blue"/><circle r="28" style="fill: blue"/><circle r="29" style="fill: blue"/></svg>
```

## prints {"xml":true,"mode":"minify","renderEmbeddedSource":{"fixture":"dropSpaces"},"check":{"fixture":"check"}}: code

```
length 1082, sha256 596cafe501fd3e3d
<svg xmlns="http://www.w3.org/2000/svg"><style>c{fill:red}</style><circle r="0" style="fill:blue"/><circle r="1" style="fill:blue"/><circle r="2" style="fill:blue"/><circle r="3" style="fill:blue"/><c
…
"24" style="fill:blue"/><circle r="25" style="fill:blue"/><circle r="26" style="fill:blue"/><circle r="27" style="fill:blue"/><circle r="28" style="fill:blue"/><circle r="29" style="fill:blue"/></svg>
```

## prints {"xml":true,"mode":"minify","renderEmbeddedSource":{"fixture":"dropSpaces"},"check":{"fixture":"check"}}: check

```
{"length":1082,"offers":{"css/html":31},"elements":0}
```

## prints {"xml":true,"mode":"minify","visit":{"fixture":"countElements"},"check":{"fixture":"check"}}: code

```
length 1116, sha256 baf8e413fded5819
<svg xmlns="http://www.w3.org/2000/svg"><style>c { fill: red }</style><circle r="0" style="fill: blue"/><circle r="1" style="fill: blue"/><circle r="2" style="fill: blue"/><circle r="3" style="fill: b
…
tyle="fill: blue"/><circle r="25" style="fill: blue"/><circle r="26" style="fill: blue"/><circle r="27" style="fill: blue"/><circle r="28" style="fill: blue"/><circle r="29" style="fill: blue"/></svg>
```

## prints {"xml":true,"mode":"minify","visit":{"fixture":"countElements"},"check":{"fixture":"check"}}: check

```
{"length":1116,"offers":{},"elements":32}
```

## prints {"xml":true,"mode":"minify","visit":{"fixture":"countElements"},"check":{"fixture":"check"}}: visits

```
#10 circle
#20 circle
#30 circle
```

## parses {"entry":"SourceProcessor","visit":{"fixture":"countElements"}}: visits

```
#10 circle
#20 circle
#30 circle
```

## parses {"check":{"fixture":"lengths"}}: tree

```
length 9472, sha256 2054eb1411954808
Document[0,1116]
  childNodes: Element[0,1116] name="svg" name[1,4] content[40,1110] startTag[0,40] endTag[1110,1116]
    attributes: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" na
…
     attributes[0]: Attribute[1083,1089] name="r" value="29" name[1083,1084] value[1086,1088]
      attributes[1]: Attribute[1090,1108] name="style" value="fill: blue" name[1090,1095] value[1097,1107]
```

## parses {"check":{"fixture":"lengths"}}: check

```
[9472,0]
```
