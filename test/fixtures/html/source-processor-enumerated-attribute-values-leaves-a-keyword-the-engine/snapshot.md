## tokenizes: tokens

```
attr[3,9|11,15|10,11|15,16]" attr[17,21|22,23] open[0,24|1,2] text[24,25] close[25,29|27,28] end=29
```

## parses: tree

```
Document[0,29]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,29] name="a" name[1,2] content[24,25] startTag[0,24] endTag[25,29]
        attributes[0]: Attribute[3,16] name="target" value="_TOP" name[3,9] value[11,15]
        attributes[1]: Attribute[17,23] name="href" value="x" name[17,21] value[22,23]
        childNodes: Text[24,25] value="l"
```

## parses: errors

```
warning[0,24]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<a target="_TOP" href="x">l</a>
```

## prints {"mode":"minify"}: code

```
<a target=_TOP href=x>l</a>
```

## prints {"mode":"copy"}: code

```
<a target="_TOP" href=x>l</a>
```
