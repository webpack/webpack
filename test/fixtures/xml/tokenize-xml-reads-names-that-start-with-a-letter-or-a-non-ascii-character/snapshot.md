## tokenizes: tokens

```
attr[5,7|9,10|8,9|10,11]' attr[12,14|16,17|15,16|17,18]' open[0,19|1,4] open[19,23|20,21|21,22]/ open[23,27|24,25|25,26]/ open[27,31|28,30] close[31,36|33,35] close[36,42|38,41] end=42
```

## parses: tree

```
Document[0,42]
  childNodes: Element[0,42] name="é:ü" name[1,4] content[19,36] startTag[0,19] endTag[36,42]
    attributes[0]: Attribute[5,11] name="_x" value="1" name[5,7] value[9,10]
    attributes[1]: Attribute[12,18] name=":y" value="2" name[12,14] value[16,17]
    childNodes[0]: Element[19,23] name="A" selfClosing name[20,21] content[23,23] startTag[19,23]
    childNodes[1]: Element[23,27] name="_" selfClosing name[24,25] content[27,27] startTag[23,27]
    childNodes[2]: Element[27,36] name=":n" name[28,30] content[31,31] startTag[27,31] endTag[31,36]
```

## prints {"mode":"beautify"}: code

```
<é:ü _x='1' :y='2'><A/><_/><:n></:n></é:ü>
```

## prints {"mode":"minify"}: code

```
<é:ü _x="1" :y="2"><A/><_/><:n/></é:ü>
```
