## tokenizes: tokens

```
open[0,3|1,2] open[3,13|4,12] open[13,20|14,19] text[20,31] end=31
```

## parses: tree

```
Document[0,31]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,31] name="p" name[1,2] content[3,31] startTag[0,3]
        childNodes: Element[3,31] name="noscript" name[4,12] content[13,31] startTag[3,13]
          childNodes: Element[13,31] name="style" name[14,19] content[20,31] startTag[13,20]
            childNodes: Text[20,31] value="p{color:red"
```

## parses: errors

```
warning[0,3]:expected-doctype-but-got-start-tag warning[31,31]:expected-named-closing-tag-but-got-eof warning[31,31]:expected-closing-tag-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<p><noscript><style>p{color:red
```
