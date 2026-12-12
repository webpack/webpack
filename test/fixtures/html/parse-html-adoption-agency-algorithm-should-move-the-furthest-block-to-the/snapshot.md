## tokenizes: tokens

```
open[0,3|1,2] text[3,4] open[4,7|5,6] text[7,8] close[8,12|10,11] text[12,13] close[13,17|15,16] end=17
```

## parses: tree

```
Document[0,17]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,3] name="b" name[1,2] content[3,3] startTag[0,3]
        childNodes: Text[3,4] value="1"
      childNodes[1]: Element[4,17] name="p" name[5,6] content[7,13] startTag[4,7] endTag[13,17]
        childNodes[0]: Element[0,12] name="b"
          childNodes: Text[7,8] value="2"
        childNodes[1]: Text[12,13] value="3"
```

## parses: errors

```
warning[0,3]:expected-doctype-but-got-start-tag warning[8,12]:adoption-agency-1.3
```

## prints {"mode":"beautify"}: code

```
<b>1</b><p><b>2</b>3</p>
```

## prints {"mode":"minify"}: code

```
<b>1</b><p><b>2</b>3
```

## prints {"mode":"copy"}: code

```
<b>1<p>2</b>3</p>
```
