## tokenizes: tokens

```
attr[7,8|10,11|9,10|11,12]" attr[13,14|16,17|15,16|17,18]' attr[19,20|21,22] attr[23,31|-1,-1] open[0,32|1,6] end=32
```

## parses: tree

```
Document[0,32]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,32] name="input" selfClosing name[1,6] content[32,32] startTag[0,32]
        attributes[0]: Attribute[7,12] name="a" value="1" name[7,8] value[10,11]
        attributes[1]: Attribute[13,18] name="b" value="2" name[13,14] value[16,17]
        attributes[2]: Attribute[19,22] name="c" value="3" name[19,20] value[21,22]
        attributes[3]: Attribute[23,31] name="disabled" name[23,31]
```

## parses: errors

```
warning[0,32]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<input a="1" b="2" c="3" disabled />
```

## prints {"mode":"minify"}: code

```
<input a=1 b=2 c=3 disabled>
```

## prints {"mode":"copy"}: code

```
<input a="1" b='2' c=3 disabled>
```
