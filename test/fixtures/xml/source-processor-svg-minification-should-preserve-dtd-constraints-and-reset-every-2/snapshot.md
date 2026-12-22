## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" attr[40,44|46,53|45,46|53,54]" open[0,55|1,4] attr[61,62|64,80|63,64|80,81]" attr[82,91|93,107|92,93|107,108]" open[55,110|56,60|108,109]/ open[110,114|111,112|112,113]/ close[114,120|116,119] end=120
```

## parses: tree

```
Document[0,120]
  childNodes: Element[0,120] name="svg" name[1,4] content[55,114] startTag[0,55] endTag[114,120]
    attributes[0]: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    attributes[1]: Attribute[40,54] name="fill" value="#ff0000" name[40,44] value[46,53]
    childNodes[0]: Element[55,110] name="path" selfClosing name[56,60] content[110,110] startTag[55,110]
      attributes[0]: Attribute[61,81] name="d" value="M000 000L001 002" name[61,62] value[64,80]
      attributes[1]: Attribute[82,108] name="transform" value="scale(001 001)" name[82,91] value[93,107]
    childNodes[1]: Element[110,114] name="g" selfClosing name[111,112] content[114,114] startTag[110,114]
```

## prints {"mode":"beautify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" fill="#ff0000"><path d="M000 000L001 002" transform="scale(001 001)"/><g/></svg>
```

## prints {"xml":true,"mode":"minify","shortenSvgNumbers":true,"shortenSvgColors":true,"shortenSvgPathData":true,"removeEmptyElements":true,"renderEmbeddedSource":"builtin"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" fill="red"><path d="M0 0" transform="scale(1)"/></svg>
```
