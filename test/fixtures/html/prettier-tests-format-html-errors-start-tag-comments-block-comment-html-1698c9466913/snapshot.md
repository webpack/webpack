## tokenizes: tokens

```
warning[6,7]:unexpected-solidus-in-tag attr[6,7|-1,-1] attr[8,13|-1,-1] attr[14,21|-1,-1] attr[22,23|-1,-1] open[0,25|1,4|23,24]/ close[25,31|27,30] text[31,32] end=32
```

## parses: tree

```
Document[0,32]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,31] name="div" name[1,4] content[25,25] startTag[0,25] endTag[25,31]
        attributes[0]: Attribute[6,7] name="*" name[6,7]
        attributes[1]: Attribute[8,13] name="block" name[8,13]
        attributes[2]: Attribute[14,21] name="comment" name[14,21]
      childNodes[1]: Text[31,32] value="\n"
```

## parses: errors

```
warning[6,7]:unexpected-solidus-in-tag warning[0,25]:expected-doctype-but-got-start-tag warning[0,25]:non-void-html-element-start-tag-with-trailing-solidus
```

## prints {"mode":"beautify"}: code

```
<div /* block comment */></div>

```
