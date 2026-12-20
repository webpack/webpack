## tokenizes: tokens

```
open[0,5|1,4] open[5,14|6,13] close[14,24|16,23] text[24,30] close[30,36|32,35] end=36
```

## parses: tree

```
Document[0,36]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,36] name="div" name[1,4] content[5,30] startTag[0,5] endTag[30,36]
        childNodes[0]: Element[5,24] name="listing" name[6,13] content[14,14] startTag[5,14] endTag[14,24]
        childNodes[1]: Text[24,30] value="\nafter"
```

## parses: errors

```
warning[0,5]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<div><listing></listing>
after</div>
```
