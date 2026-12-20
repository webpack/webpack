## tokenizes: tokens

```
attr[5,8|10,15|9,10|15,16]" attr[17,22|-1,-1] attr[23,24|25,26] attr[27,28|29,30] attr[31,32|34,35|33,34|35,36]" open[0,38|1,4|36,37]/ end=38
```

## parses: tree

```
Document[0,38]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,38] name="img" selfClosing name[1,4] content[38,38] startTag[0,38]
        attributes[0]: Attribute[5,16] name="src" value="a.png" name[5,8] value[10,15]
        attributes[1]: Attribute[17,22] name="{{x}}" name[17,22]
        attributes[2]: Attribute[23,26] name="b" value="1" name[23,24] value[25,26]
        attributes[3]: Attribute[31,36] name="c" value="d" name[31,32] value[34,35]
```

## parses: errors

```
warning[0,38]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<img src="a.png" {{x}} b=1 b=2 c="d"/>
```

## prints {"mode":"minify"}: code

```
<img src=a.png {{x}} b=1 b=2 c=d />
```
