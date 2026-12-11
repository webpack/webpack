## tokenizes: tokens

```
open[0,3|1,2] text[3,4] comment[4,12|8,9|4,8]<!-- text[12,13] close[13,17|15,16] end=17
```

## parses: tree

```
Document[0,17]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,17] name="p" name[1,2] content[3,13] startTag[0,3] endTag[13,17]
        childNodes[0]: Text[3,4] value="a"
        childNodes[1]: Comment[4,12] value="b"
        childNodes[2]: Text[12,13] value="c"
```

## parses: errors

```
warning[0,3]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<p>a<!--b-->c</p>
```

## prints {"mode":"minify"}: code

```
<p>ac
```
