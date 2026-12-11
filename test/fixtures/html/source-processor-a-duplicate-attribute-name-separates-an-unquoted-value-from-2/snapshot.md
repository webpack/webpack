## tokenizes: tokens

```
attr[3,4|6,7|5,6|7,8]" warning[9,10]:unexpected-solidus-in-tag attr[9,14|-1,-1] attr[15,16|17,18] attr[19,20|21,22] open[0,23|1,2] text[23,24] close[24,28|26,27] end=28
```

## parses: tree

```
Document[0,28]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,28] name="p" name[1,2] content[23,24] startTag[0,23] endTag[24,28]
        attributes[0]: Attribute[3,8] name="a" value="b" name[3,4] value[6,7]
        attributes[1]: Attribute[9,14] name="{{x}}" name[9,14]
        attributes[2]: Attribute[15,18] name="c" value="1" name[15,16] value[17,18]
        childNodes: Text[23,24] value="t"
```

## parses: errors

```
warning[9,10]:unexpected-solidus-in-tag warning[0,23]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<p a="b"/{{x}} c=1 c=1>t</p>
```

## prints {"mode":"minify"}: code

```
<p a=b /{{x}} c=1 c=1>t
```
