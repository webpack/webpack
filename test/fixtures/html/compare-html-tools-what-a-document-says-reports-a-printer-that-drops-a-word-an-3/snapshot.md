## tokenizes: tokens

```
open[0,3|1,2] text[3,10] close[10,14|12,13] text[14,15] open[15,22|16,21] text[22,35] close[35,43|37,42] end=43
```

## parses: tree

```
Document[0,43]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,14] name="p" name[1,2] content[3,10] startTag[0,3] endTag[10,14]
        childNodes: Text[3,10] value="one two"
      childNodes[1]: Text[14,15] value="x"
      childNodes[2]: Element[15,43] name="style" name[16,21] content[22,35] startTag[15,22] endTag[35,43]
        childNodes: Text[22,35] value=".a{color:red}"
```

## parses: errors

```
warning[0,3]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<p>one two</p>x<style>.a{color:red}</style>
```
