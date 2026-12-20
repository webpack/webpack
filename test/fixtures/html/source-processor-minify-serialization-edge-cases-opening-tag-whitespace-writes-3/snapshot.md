## tokenizes: tokens

```
attr[3,4|6,7|5,6|7,8]" warning[9,10]:unexpected-solidus-in-tag attr[9,10|-1,-1] open[0,11|1,2] text[11,12] close[12,16|14,15] end=16
```

## parses: tree

```
Document[0,16]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,16] name="p" name[1,2] content[11,12] startTag[0,11] endTag[12,16]
        attributes[0]: Attribute[3,8] name="a" value="b" name[3,4] value[6,7]
        attributes[1]: Attribute[9,10] name="c" name[9,10]
        childNodes: Text[11,12] value="t"
```

## parses: errors

```
warning[9,10]:unexpected-solidus-in-tag warning[0,11]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<p a="b"/c>t</p>
```

## prints {"mode":"minify"}: code

```
<p a=b c>t
```
