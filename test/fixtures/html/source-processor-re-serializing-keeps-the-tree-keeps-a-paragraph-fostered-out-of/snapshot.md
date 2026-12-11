## tokenizes: tokens

```
open[0,3|1,2] close[3,7|5,6] open[7,14|8,13] close[14,22|16,21] end=22
```

## parses: tree

```
Document[0,22]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,7] name="p" name[1,2] content[3,3] startTag[0,3] endTag[3,7]
      childNodes[1]: Element[7,22] name="table" name[8,13] content[14,14] startTag[7,14] endTag[14,22]
```

## parses: errors

```
warning[0,3]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<p></p><table></table>
```
