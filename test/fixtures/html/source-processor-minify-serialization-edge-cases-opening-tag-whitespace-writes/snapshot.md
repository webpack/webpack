## tokenizes: tokens

```
attr[3,4|-1,-1] warning[5,6]:unexpected-solidus-in-tag attr[5,6|-1,-1] open[0,7|1,2] text[7,8] close[8,12|10,11] end=12
```

## parses: tree

```
Document[0,12]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,12] name="p" name[1,2] content[7,8] startTag[0,7] endTag[8,12]
        attributes[0]: Attribute[3,4] name="a" name[3,4]
        attributes[1]: Attribute[5,6] name="b" name[5,6]
        childNodes: Text[7,8] value="t"
```

## parses: errors

```
warning[5,6]:unexpected-solidus-in-tag warning[0,7]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<p a/b>t</p>
```

## prints {"mode":"minify"}: code

```
<p a/b>t
```
