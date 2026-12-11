## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]' open[0,42|1,4] text[42,44] attr[52,57|59,60|58,59|60,61]' open[44,64|45,49|62,63]/ text[64,66] close[66,72|68,71] end=72
```

## parses: tree

```
Document[0,72]
  childNodes: Element[0,72] name="svg" name[1,4] content[42,66] startTag[0,42] endTag[66,72]
    attributes: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    childNodes[0]: Text[42,44] value="  "
    childNodes[1]: Element[44,64] name="rect" selfClosing name[45,49] content[64,64] startTag[44,64]
      attributes: Attribute[52,61] name="width" value="1" name[52,57] value[59,60]
    childNodes[2]: Text[64,66] value="  "
```

## prints {"mode":"beautify"}: code

```
<svg xmlns='http://www.w3.org/2000/svg'>  <rect width='1'/>  </svg>
```

## prints {"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">  <rect width="1"/>  </svg>
```

## prints {"mode":"copy"}: code

```
<svg xmlns='http://www.w3.org/2000/svg'  >  <rect   width='1' />  </svg>
```
