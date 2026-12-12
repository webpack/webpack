## tokenizes: tokens

```
open[0,6|1,5] open[6,16|7,15] close[16,21|18,20] comment[21,31|25,28|21,25]<!-- close[31,42|33,41] end=42
```

## parses: tree

```
Document[0,42]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,16] name="head" name[1,5] content[6,16] startTag[0,6]
      childNodes: Element[6,16] name="noscript" name[7,15] content[16,16] startTag[6,16]
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[16,21] name="br" selfClosing name[17,20] content[21,16] endTag[16,21]
      childNodes[1]: Comment[21,31] value="foo"
```

## parses: errors

```
warning[0,6]:expected-doctype-but-got-start-tag warning[16,21]:unexpected-inhead-noscript-tag warning[16,21]:unexpected-end-tag-treated-as warning[31,42]:unexpected-end-tag
```

## prints {"mode":"beautify"}: code

```
<head><noscript></br><!--foo--></noscript></head>
```

## prints {"mode":"copy"}: code

```
<head><noscript></br><!--foo--></noscript>
```
