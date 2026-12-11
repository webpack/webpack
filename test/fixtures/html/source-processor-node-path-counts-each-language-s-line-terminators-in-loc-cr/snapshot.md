## tokenizes: tokens

```
open[0,3|1,2] close[3,7|5,6] text[7,8] open[8,11|9,10] close[11,15|13,14] text[15,17] open[17,20|18,19] close[20,24|22,23] end=24
```

## parses: tree

```
Document[0,24]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,7] name="i" name[1,2] content[3,3] startTag[0,3] endTag[3,7]
      childNodes[1]: Text[7,8] value="\n"
      childNodes[2]: Element[8,15] name="i" name[9,10] content[11,11] startTag[8,11] endTag[11,15]
      childNodes[3]: Text[15,17] value="\n\f"
      childNodes[4]: Element[17,24] name="i" name[18,19] content[20,20] startTag[17,20] endTag[20,24]
```

## parses: errors

```
warning[0,3]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
"<i></i>\n<i></i>\n\f<i></i>"
```

## prints {"mode":"copy"}: code

```
"<i></i>\r<i></i>\r\f<i></i>"
```
