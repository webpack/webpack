## tokenizes: tokens

```
open[0,7|1,6] open[7,10|8,9] text[10,11] close[11,15|13,14] close[15,23|17,22] end=23
```

## parses: tree

```
Document[0,23]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,23] name="my-el" name[1,6] content[7,15] startTag[0,7] endTag[15,23]
        childNodes: Element[7,15] name="p" name[8,9] content[10,11] startTag[7,10] endTag[11,15]
          childNodes: Text[10,11] value="x"
```

## parses: errors

```
warning[0,7]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<my-el><p>x</p></my-el>
```
