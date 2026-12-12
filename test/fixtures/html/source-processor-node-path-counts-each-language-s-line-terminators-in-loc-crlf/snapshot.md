## tokenizes: tokens

```
open[0,3|1,2] close[3,7|5,6] text[7,9] open[9,12|10,11] close[12,16|14,15] text[16,19] open[19,22|20,21] close[22,26|24,25] end=26
```

## parses: tree

```
Document[0,26]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,7] name="i" name[1,2] content[3,3] startTag[0,3] endTag[3,7]
      childNodes[1]: Text[7,9] value="\n"
      childNodes[2]: Element[9,16] name="i" name[10,11] content[12,12] startTag[9,12] endTag[12,16]
      childNodes[3]: Text[16,19] value="\n\f"
      childNodes[4]: Element[19,26] name="i" name[20,21] content[22,22] startTag[19,22] endTag[22,26]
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
"<i></i>\r\n<i></i>\r\n\f<i></i>"
```
