## tokenizes: tokens

```
attr[3,7|9,14|8,9|14,15]" open[0,16|1,2] text[16,17] close[17,21|19,20] end=21
```

## parses: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,21] name="a" name[1,2] content[16,17] startTag[0,16] endTag[17,21]
        attributes: Attribute[3,15] name="ping" value="/z /a" name[3,7] value[9,14]
        childNodes: Text[16,17] value="l"
```

## parses: errors

```
warning[0,16]:expected-doctype-but-got-start-tag
```

## prints {"mode":"minify"}: code

```
<a ping="/z /a">l</a>
```

## prints {"mode":"minify","sortTokenLists":true}: code

```
<a ping="/z /a">l</a>
```
