## tokenizes: tokens

```
comment[0,31|2,29|0,2]<? attr[36,41|43,69|42,43|69,70]" open[31,71|32,35] attr[77,78|80,93|79,80|93,94]" attr[95,99|101,108|100,101|108,109]" open[71,111|72,76|109,110]/ close[111,117|113,116] text[117,118] end=118
```

## parses: tree

```
Document[0,118]
  childNodes[0]: ProcessingInstruction[0,31] name="xml-stylesheet" value="href=\"a.css\""
  childNodes[1]: Element[31,117] name="svg" name[32,35] content[71,111] startTag[31,71] endTag[111,117]
    attributes: Attribute[36,70] name="xmlns" value="http://www.w3.org/2000/svg" name[36,41] value[43,69]
    childNodes: Element[71,111] name="path" selfClosing name[72,76] content[111,111] startTag[71,111]
      attributes[0]: Attribute[77,94] name="d" value="M010 0L010 10" name[77,78] value[80,93]
      attributes[1]: Attribute[95,109] name="fill" value="#ff0000" name[95,99] value[101,108]
```

## prints {"mode":"beautify"}: code

```
<?xml-stylesheet href="a.css"?><svg xmlns="http://www.w3.org/2000/svg"><path d="M010 0L010 10" fill="#ff0000"/></svg>
```

## prints {"mode":"copy"}: code

```
<?xml-stylesheet href="a.css"?><svg xmlns="http://www.w3.org/2000/svg"><path d="M010 0L010 10" fill="#ff0000"/></svg>

```
