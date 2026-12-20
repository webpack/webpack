## tokenizes: tokens

```
open[0,8|1,7] close[8,12|10,11] text[12,13] end=13
```

## parses: tree

```
Document[0,13]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,13] name="applet" name[1,7] content[8,13] startTag[0,8]
        childNodes: Text[12,13] value="x"
```

## parses: errors

```
warning[0,8]:expected-doctype-but-got-start-tag warning[8,12]:unexpected-end-tag warning[13,13]:expected-closing-tag-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<applet>x</applet>
```

## prints {"mode":"copy"}: code

```
<applet></b>x
```
