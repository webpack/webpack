## tokenizes: tokens

```
attr[4,8|10,11|9,10|11,12]" open[0,13|1,3] open[13,17|14,16] text[17,18] close[18,23|20,22] end=23
```

## parses: tree

```
Document[0,23]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,23] name="ol" name[1,3] content[13,18] startTag[0,13] endTag[18,23]
        attributes: Attribute[4,12] name="type" value="A" name[4,8] value[10,11]
        childNodes: Element[13,18] name="li" name[14,16] content[17,18] startTag[13,17]
          childNodes: Text[17,18] value="x"
```

## parses: errors

```
warning[0,13]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<ol type="A"><li>x</li></ol>
```

## prints {"mode":"minify"}: code

```
<ol type=A><li>x</ol>
```

## prints {"mode":"copy"}: code

```
<ol type="A"><li>x</ol>
```
