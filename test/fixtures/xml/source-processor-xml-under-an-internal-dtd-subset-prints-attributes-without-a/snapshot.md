## tokenizes: tokens

```
attr[3,4|-1,-1] attr[5,6|7,8] attr[9,10|12,13|11,12|13,14]' open[0,16|1,2|14,15]/ end=16
```

## parses: tree

```
Document[0,16]
  childNodes: Element[0,16] name="d" selfClosing name[1,2] content[16,16] startTag[0,16]
    attributes[0]: Attribute[3,4] name="a" name[3,4]
    attributes[1]: Attribute[5,8] name="b" value="c" name[5,6] value[7,8]
    attributes[2]: Attribute[9,14] name="d" value="e" name[9,10] value[12,13]
```

## prints {"xml":true,"mode":"minify"}: code

```
<d a="" b="c" d="e"/>
```

## prints {"xml":true,"mode":"beautify"}: code

```
<d a b=c d='e'/>
```
