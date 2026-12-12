## tokenizes: tokens

```
open[0,6|1,5] open[6,16|7,15] comment[16,24|20,21|16,20]<!-- text[24,26] end=26
```

## parses: tree

```
Document[0,26]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,25] name="head" name[1,5] content[6,25] startTag[0,6]
      childNodes: Element[6,25] name="noscript" name[7,15] content[16,25] startTag[6,16]
        childNodes[0]: Comment[16,24] value="c"
        childNodes[1]: Text[24,25] value="\n"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Text[25,26] value="x"
```

## parses: errors

```
warning[0,6]:expected-doctype-but-got-start-tag warning[25,26]:char-in-head-noscript
```

## prints {"mode":"beautify"}: code

```
<head><noscript><!--c-->
x</noscript></head>
```

## prints {"mode":"copy"}: code

```
<head><noscript><!--c-->
x
```
