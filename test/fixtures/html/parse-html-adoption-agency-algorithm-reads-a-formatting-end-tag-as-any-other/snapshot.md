## tokenizes: tokens

```
open[0,4|1,3] open[4,12|5,11] close[12,21|14,20] close[21,26|23,25] open[26,29|27,28] end=29
```

## parses: tree

```
Document[0,29]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,26] name="em" name[1,3] content[4,21] startTag[0,4] endTag[21,26]
        childNodes: Element[4,21] name="select" name[5,11] content[12,12] startTag[4,12] endTag[12,21]
      childNodes[1]: Element[26,29] name="x" name[27,28] content[29,29] startTag[26,29]
```

## parses: errors

```
warning[0,4]:expected-doctype-but-got-start-tag warning[29,29]:expected-closing-tag-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<em><select></select></em><x></x>
```

## prints {"mode":"copy"}: code

```
<em><select></select></em><x>
```
