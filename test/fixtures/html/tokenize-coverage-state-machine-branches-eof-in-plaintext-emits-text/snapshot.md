## tokenizes: tokens

```
open[0,11|1,10] text[11,21] end=21
```

## parses: tree

```
Document[0,21]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,21] name="plaintext" name[1,10] content[11,21] startTag[0,11]
        childNodes: Text[11,21] value="raw < text"
```

## parses: errors

```
warning[0,11]:expected-doctype-but-got-start-tag warning[21,21]:expected-closing-tag-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<plaintext>raw < text
```
