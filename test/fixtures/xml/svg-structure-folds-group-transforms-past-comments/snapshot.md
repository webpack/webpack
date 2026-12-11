## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" open[0,40|1,4] attr[43,52|54,62|53,54|62,63]" open[40,64|41,42] text[64,65] comment[65,78|69,75|65,69]<!-- text[78,79] open[79,95|80,94] open[95,102|96,100|100,101]/ close[102,119|104,118] text[119,120] attr[126,131|133,134|132,133|134,135]" attr[136,142|144,145|143,144|145,146]" open[120,148|121,125|146,147]/ text[148,149] close[149,153|151,152] close[153,159|155,158] text[159,160] end=160
```

## parses: tree

```
Document[0,160]
  childNodes: Element[0,159] name="svg" name[1,4] content[40,153] startTag[0,40] endTag[153,159]
    attributes: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    childNodes: Element[40,153] name="g" name[41,42] content[64,149] startTag[40,64] endTag[149,153]
      attributes: Attribute[43,63] name="transform" value="scale(2)" name[43,52] value[54,62]
      childNodes[0]: Text[64,65] value=" "
      childNodes[1]: Comment[65,78] value=" kept "
      childNodes[2]: Text[78,79] value=" "
      childNodes[3]: Element[79,119] name="linearGradient" name[80,94] content[95,102] startTag[79,95] endTag[102,119]
        childNodes: Element[95,102] name="stop" selfClosing name[96,100] content[102,102] startTag[95,102]
      childNodes[4]: Text[119,120] value=" "
      childNodes[5]: Element[120,148] name="rect" selfClosing name[121,125] content[148,148] startTag[120,148]
        attributes[0]: Attribute[126,135] name="width" value="1" name[126,131] value[133,134]
        attributes[1]: Attribute[136,146] name="height" value="1" name[136,142] value[144,145]
      childNodes[6]: Text[148,149] value=" "
```

## prints {"mode":"beautify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><g transform="scale(2)"> <!-- kept --> <linearGradient><stop/></linearGradient> <rect width="1" height="1"/> </g></svg>
```

## prints {"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><g transform="scale(2)">  <linearGradient><stop/></linearGradient> <rect width="1" height="1"/> </g></svg>
```

## prints {"mode":"minify","cleanupSvgStructure":true,"transforms":{"comments":"all"}}: code

```
<svg xmlns="http://www.w3.org/2000/svg"> <!-- kept -->  <rect width="1" height="1" transform="scale(2)"/> </svg>
```

## prints {"mode":"copy"}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><g transform="scale(2)"> <!-- kept --> <linearGradient><stop/></linearGradient> <rect width="1" height="1"/> </g></svg>

```
