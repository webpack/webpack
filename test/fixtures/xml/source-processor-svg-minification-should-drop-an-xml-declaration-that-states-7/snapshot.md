## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" open[0,40|1,4] comment[40,61|42,59|40,42]<? close[61,67|63,66] text[67,68] end=68
```

## parses: tree

```
Document[0,68]
  childNodes: Element[0,67] name="svg" name[1,4] content[40,61] startTag[0,40] endTag[61,67]
    attributes: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    childNodes: ProcessingInstruction[40,61] name="xml" value="version=\"1.0\""
```

## prints {"mode":"beautify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><?xml version="1.0"?></svg>
```

## prints {"mode":"copy"}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><?xml version="1.0"?></svg>

```
