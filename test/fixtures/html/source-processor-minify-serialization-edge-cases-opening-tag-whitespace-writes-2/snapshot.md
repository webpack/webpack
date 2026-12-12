## tokenizes: tokens

```
attr[3,4|-1,-1] warning[6,7]:unexpected-solidus-in-tag attr[7,8|-1,-1] open[0,9|1,2] text[9,10] close[10,14|12,13] end=14
```

## parses: tree

```
Document[0,14]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,14] name="p" name[1,2] content[9,10] startTag[0,9] endTag[10,14]
        attributes[0]: Attribute[3,4] name="a" name[3,4]
        attributes[1]: Attribute[7,8] name="b" name[7,8]
        childNodes: Text[9,10] value="t"
```

## parses: errors

```
warning[6,7]:unexpected-solidus-in-tag warning[0,9]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<p a / b>t</p>
```

## prints {"mode":"minify"}: code

```
<p a b>t
```
