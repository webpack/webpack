## tokenizes: tokens

```
open[0,9|1,8] text[9,10] close[10,20|12,19] text[20,21] end=21
```

## parses: tree

```
Document[0,21]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,20] name="marquee" name[1,8] content[9,10] startTag[0,9] endTag[10,20]
        childNodes: Text[9,10] value="a"
      childNodes[1]: Text[20,21] value="b"
```

## parses: errors

```
warning[0,9]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<marquee>a</marquee>b
```
