## tokenizes: tokens

```
open[0,4|1,3] text[4,5] close[5,10|7,9] open[10,14|11,13] text[14,15] close[15,20|17,19] end=20
```

## parses: tree

```
Document[0,20]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,10] name="li" name[1,3] content[4,5] startTag[0,4] endTag[5,10]
        childNodes: Text[4,5] value="a"
      childNodes[1]: Element[10,20] name="li" name[11,13] content[14,15] startTag[10,14] endTag[15,20]
        childNodes: Text[14,15] value="b"
```

## parses: errors

```
warning[0,4]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<li>a</li><li>b</li>
```

## prints {"mode":"minify"}: code

```
<li>a<li>b
```

## prints {"mode":"minify","removeImpliedTags":true}: code

```
<li>a<li>b
```
