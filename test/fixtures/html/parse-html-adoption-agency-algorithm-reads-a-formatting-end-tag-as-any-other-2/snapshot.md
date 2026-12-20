## tokenizes: tokens

```
open[0,4|1,3] open[4,12|5,11] open[12,20|13,19] close[20,29|22,28] close[29,34|31,33] open[34,37|35,36] end=37
```

## parses: tree

```
Document[0,37]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,34] name="em" name[1,3] content[4,29] startTag[0,4] endTag[29,34]
        childNodes: Element[4,12] name="select" name[5,11] content[12,12] startTag[4,12]
      childNodes[1]: Element[34,37] name="x" name[35,36] content[37,37] startTag[34,37]
```

## parses: errors

```
warning[0,4]:expected-doctype-but-got-start-tag warning[12,20]:unexpected-select-in-select warning[20,29]:unexpected-end-tag warning[37,37]:expected-closing-tag-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<em><select></select></em><x></x>
```

## prints {"mode":"copy"}: code

```
<em><select><select></select></em><x>
```
