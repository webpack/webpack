## tokenizes: tokens

```
attr[3,8|10,33|9,10|33,34]" open[0,35|1,2] text[35,36] close[36,40|38,39] end=40
```

## parses: tree

```
Document[0,40]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,40] name="p" name[1,2] content[35,36] startTag[0,35] endTag[36,40]
        attributes: Attribute[3,34] name="title" value="<b>bold</b>" name[3,8] value[10,33]
        childNodes: Text[35,36] value="t"
```

## parses: errors

```
warning[0,35]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<p title="&lt;b&gt;bold&lt;/b&gt;">t</p>
```

## prints {"mode":"minify"}: code

```
<p title="<b>bold</b>">t
```
