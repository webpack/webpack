## tokenizes: tokens

```
open[0,3|1,2] text[3,8] close[8,12|10,11] open[12,20|13,19] text[20,28] close[28,37|30,36] end=37
```

## parses: tree

```
Document[0,37]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,12] name="p" name[1,2] content[3,8] startTag[0,3] endTag[8,12]
        childNodes: Text[3,8] value="prose"
      childNodes[1]: Element[12,37] name="script" name[13,19] content[20,28] startTag[12,20] endTag[28,37]
        childNodes: Text[20,28] value="var x=1;"
```

## parses: errors

```
warning[0,3]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<p>prose</p><script>var x=1;</script>
```
