## tokenizes: tokens

```
open[0,5|1,4] open[5,15|6,14] close[15,26|17,25] text[26,32] close[32,38|34,37] end=38
```

## parses: tree

```
Document[0,38]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,38] name="div" name[1,4] content[5,32] startTag[0,5] endTag[32,38]
        childNodes[0]: Element[5,26] name="textarea" name[6,14] content[15,15] startTag[5,15] endTag[15,26]
        childNodes[1]: Text[26,32] value="\nafter"
```

## parses: errors

```
warning[0,5]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<div><textarea></textarea>
after</div>
```
