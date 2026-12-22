## tokenizes: tokens

```
attr[7,14|16,42|15,16|42,43]" open[0,44|1,6] open[44,50|45,48|48,49]/ open[50,59|51,57|57,58]/ close[59,67|61,66] end=67
```

## parses: tree

```
Document[0,67]
  childNodes: Element[0,67] name="s:svg" name[1,6] content[44,59] startTag[0,44] endTag[59,67]
    attributes: Attribute[7,43] name="xmlns:s" value="http://www.w3.org/2000/svg" name[7,14] value[16,42]
    childNodes[0]: Element[44,50] name="s:g" selfClosing name[45,48] content[50,50] startTag[44,50]
    childNodes[1]: Element[50,59] name="s:defs" selfClosing name[51,57] content[59,59] startTag[50,59]
```

## prints {"mode":"beautify"}: code

```
<s:svg xmlns:s="http://www.w3.org/2000/svg"><s:g/><s:defs/></s:svg>
```

## prints {"mode":"minify","shortenSvgNumbers":true,"shortenSvgColors":true,"shortenSvgPathData":true,"removeEmptyElements":true}: code

```
<s:svg xmlns:s="http://www.w3.org/2000/svg"/>
```
