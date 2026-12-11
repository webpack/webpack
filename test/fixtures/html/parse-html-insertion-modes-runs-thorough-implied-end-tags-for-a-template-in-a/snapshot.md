## tokenizes: tokens

```
open[0,7|1,6] open[7,14|8,13] open[14,24|15,23] open[24,28|25,27] close[28,39|30,38] close[39,47|41,46] end=47
```

## parses: tree

```
Document[0,47]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,47] name="table" name[1,6] content[7,39] startTag[0,7] endTag[39,47]
        childNodes: Element[7,39] name="thead" name[8,13] content[14,39] startTag[7,14]
          childNodes: Element[14,39] name="template" name[15,23] content[24,28] startTag[14,24] endTag[28,39]
            content: DocumentFragment[0,0]
              childNodes: Element[24,28] name="td" name[25,27] content[28,28] startTag[24,28]
```

## parses: errors

```
warning[0,7]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<table><thead><template><td></td></template></thead></table>
```

## prints {"mode":"copy"}: code

```
<table><thead><template><td></template></table>
```
