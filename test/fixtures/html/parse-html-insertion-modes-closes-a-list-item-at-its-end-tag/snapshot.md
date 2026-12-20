## tokenizes: tokens

```
open[0,4|1,3] open[4,8|5,7] text[8,9] close[9,14|11,13] text[14,15] close[15,20|17,19] end=20
```

## parses: tree

```
Document[0,20]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,20] name="ul" name[1,3] content[4,15] startTag[0,4] endTag[15,20]
        childNodes[0]: Element[4,14] name="li" name[5,7] content[8,9] startTag[4,8] endTag[9,14]
          childNodes: Text[8,9] value="A"
        childNodes[1]: Text[14,15] value="B"
```

## parses: errors

```
warning[0,4]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<ul><li>A</li>B</ul>
```
