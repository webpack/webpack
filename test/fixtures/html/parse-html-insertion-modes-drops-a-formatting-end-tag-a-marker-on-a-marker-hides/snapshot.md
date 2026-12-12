## tokenizes: tokens

```
open[0,8|1,7] open[8,17|9,16] close[17,21|19,20] text[21,22] end=22
```

## parses: tree

```
Document[0,22]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,22] name="applet" name[1,7] content[8,22] startTag[0,8]
        childNodes: Element[8,22] name="marquee" name[9,16] content[17,22] startTag[8,17]
          childNodes: Text[21,22] value="x"
```

## parses: errors

```
warning[0,8]:expected-doctype-but-got-start-tag warning[17,21]:unexpected-end-tag warning[22,22]:expected-closing-tag-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<applet><marquee>x</marquee></applet>
```

## prints {"mode":"copy"}: code

```
<applet><marquee></b>x
```
