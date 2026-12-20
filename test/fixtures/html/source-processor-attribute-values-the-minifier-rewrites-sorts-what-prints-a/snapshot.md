## tokenizes: tokens

```
attr[7,11|12,16] attr[17,18|19,20] attr[21,22|23,24] open[0,25|1,6] attr[32,33|34,35] attr[36,40|41,45] open[25,46|26,31] end=46
```

## parses: tree

```
Document[0,46]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,25] name="input" selfClosing name[1,6] content[25,25] startTag[0,25]
        attributes[0]: Attribute[7,16] name="type" value="text" name[7,11] value[12,16]
        attributes[1]: Attribute[17,20] name="a" value="1" name[17,18] value[19,20]
        attributes[2]: Attribute[21,24] name="b" value="2" name[21,22] value[23,24]
      childNodes[1]: Element[25,46] name="input" selfClosing name[26,31] content[46,46] startTag[25,46]
        attributes[0]: Attribute[32,35] name="b" value="3" name[32,33] value[34,35]
        attributes[1]: Attribute[36,45] name="type" value="text" name[36,40] value[41,45]
```

## parses: errors

```
warning[0,25]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<input type="text" a="1" b="2" /><input b="3" type="text" />
```

## prints {"mode":"minify","sortAttributes":true,"removeRedundantAttributes":"all"}: code

```
<input b=2 a=1><input b=3>
```

## prints {"mode":"minify"}: code

```
<input type=text a=1 b=2><input b=3 type=text>
```

## prints {"mode":"copy"}: code

```
<input type=text a=1 b=2><input b=3 type=text>
```
