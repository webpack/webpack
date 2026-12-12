## tokenizes: tokens

```
open[0,5|1,4] open[5,15|6,14] text[15,21] close[21,32|23,31] close[32,38|34,37] end=38
```

## parses: tree

```
Document[0,38]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,38] name="div" name[1,4] content[5,32] startTag[0,5] endTag[32,38]
        childNodes: Element[5,32] name="textarea" name[6,14] content[15,21] startTag[5,15] endTag[21,32]
          childNodes: Text[15,21] value="\nkeep"
```

## parses: errors

```
warning[0,5]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<div><textarea>

keep</textarea></div>
```
