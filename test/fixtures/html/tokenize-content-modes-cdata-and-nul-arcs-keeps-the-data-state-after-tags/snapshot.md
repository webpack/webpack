## tokenizes: tokens

```
open[0,9|1,8] open[9,12|10,11] close[12,16|14,15] close[16,26|18,25] end=26
```

## parses: tree

```
Document[0,26]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,26] name="section" name[1,8] content[9,16] startTag[0,9] endTag[16,26]
        childNodes: Element[9,16] name="b" name[10,11] content[12,12] startTag[9,12] endTag[12,16]
```

## parses: errors

```
warning[0,9]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<section><b></b></section>
```
