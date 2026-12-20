## tokenizes: tokens

```
open[0,8|1,7] open[8,11|9,10] text[11,12] end=12
```

## parses: tree

```
Document[0,12]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,12] name="applet" name[1,7] content[8,12] startTag[0,8]
        childNodes: Element[8,12] name="a" name[9,10] content[11,12] startTag[8,11]
          childNodes: Text[11,12] value="x"
```

## parses: errors

```
warning[0,8]:expected-doctype-but-got-start-tag warning[12,12]:expected-closing-tag-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<applet><a>x</a></applet>
```

## prints {"mode":"copy"}: code

```
<applet><a>x
```
