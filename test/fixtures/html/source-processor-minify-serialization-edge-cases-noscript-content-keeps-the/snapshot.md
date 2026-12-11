## tokenizes: tokens

```
open[0,10|1,9] attr[16,20|22,23|21,22|23,24]" open[10,25|11,15] close[25,36|27,35] end=36
```

## parses: tree

```
Document[0,36]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes: Element[0,25] name="noscript" name[1,9] content[10,25] startTag[0,10]
        childNodes: Element[10,25] name="link" selfClosing name[11,15] content[25,25] startTag[10,25]
          attributes: Attribute[16,24] name="href" value="x" name[16,20] value[22,23]
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[0,10]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<noscript><link href="x"></noscript>
```
