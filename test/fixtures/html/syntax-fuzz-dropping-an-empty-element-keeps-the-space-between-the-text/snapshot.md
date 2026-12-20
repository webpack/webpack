## tokenizes: tokens

```
text[0,2] open[2,8|3,7] close[8,15|10,14] text[15,16] end=16
```

## parses: tree

```
Document[0,16]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Text[0,2] value="a "
      childNodes[1]: Element[2,15] name="span" name[3,7] content[8,8] startTag[2,8] endTag[8,15]
      childNodes[2]: Text[15,16] value="0"
```

## parses: errors

```
warning[0,2]:expected-doctype-but-got-chars
```

## prints {"mode":"beautify"}: code

```
a <span></span>0
```

## prints {"mode":"minify","collapseWhitespace":"all","removeEmptyElements":true}: code

```
a 0
```
