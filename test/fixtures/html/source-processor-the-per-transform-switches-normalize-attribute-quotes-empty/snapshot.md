## tokenizes: tokens

```
attr[5,10|12,12|11,12|12,13]" open[0,14|1,4] text[14,15] close[15,21|17,20] end=21
```

## parses: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,21] name="div" name[1,4] content[14,15] startTag[0,14] endTag[15,21]
        attributes: Attribute[5,13] name="class" name[5,10] value[12,12]
        childNodes: Text[14,15] value="t"
```

## parses: errors

```
warning[0,14]:expected-doctype-but-got-start-tag
```

## prints {"mode":"minify"}: code

```
<div class>t</div>
```

## prints {"mode":"minify","transforms":{"normalizeAttributeQuotes":false}}: code

```
<div class="">t</div>
```
