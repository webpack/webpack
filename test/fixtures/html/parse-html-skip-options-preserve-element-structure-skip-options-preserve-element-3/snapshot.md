## tokenizes: tokens

```
text[0,4] open[4,7|5,6] text[7,11] close[11,15|13,14] end=15
```

## parses: tree

```
Document[0,15]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Text[0,4] value="text"
      childNodes[1]: Element[4,15] name="b" name[5,6] content[7,11] startTag[4,7] endTag[11,15]
        childNodes: Text[7,11] value="bold"
```

## parses: errors

```
warning[0,4]:expected-doctype-but-got-chars
```

## prints {"mode":"beautify"}: code

```
text<b>bold</b>
```
