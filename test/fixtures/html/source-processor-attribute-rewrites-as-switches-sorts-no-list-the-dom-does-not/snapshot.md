## tokenizes: tokens

```
attr[3,7|9,17|8,9|17,18]" open[0,19|1,2] text[19,20] close[20,24|22,23] end=24
```

## parses: tree

```
Document[0,24]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,24] name="a" name[1,2] content[19,20] startTag[0,19] endTag[20,24]
        attributes: Attribute[3,18] name="ping" value="  b   a " name[3,7] value[9,17]
        childNodes: Text[19,20] value="x"
```

## parses: errors

```
warning[0,19]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<a ping="b a">x</a>
```

## prints {"mode":"minify","sortTokenLists":true,"transforms":{"normalizeListAttributes":false}}: code

```
<a ping="  b   a ">x</a>
```

## prints {"mode":"copy"}: code

```
<a ping="  b   a ">x</a>
```
