## tokenizes: tokens

```
open[0,6|1,5] open[6,9|7,8] open[9,12|10,11] text[12,13] close[13,17|15,16] open[17,21|18,19|19,20]/ close[21,29|23,28] close[29,36|31,35] end=36
```

## parses: tree

```
Document[0,36]
  childNodes: Element[0,36] name="root" name[1,5] content[6,29] startTag[0,6] endTag[29,36]
    childNodes[0]: Element[6,17] name="a" name[7,8] content[9,13] startTag[6,9] endTag[13,17]
      childNodes: Element[9,13] name="b" name[10,11] content[12,13] startTag[9,12]
        childNodes: Text[12,13] value="x"
    childNodes[1]: Element[17,21] name="c" selfClosing name[18,19] content[21,21] startTag[17,21]
```

## prints {"mode":"beautify"}: code

```
<root><a><b>x</b></a><c/></root>
```

## prints {"mode":"copy"}: code

```
<root><a><b>x</a><c/></stray></root>
```
