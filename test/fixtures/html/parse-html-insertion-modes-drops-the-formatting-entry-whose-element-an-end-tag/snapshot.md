## tokenizes: tokens

```
attr[3,5|6,7] open[0,8|1,2] open[8,11|9,10] attr[14,16|17,18] open[11,19|12,13] close[19,23|21,22] text[23,27] end=27
```

## parses: tree

```
Document[0,27]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,11] name="p" name[1,2] content[8,11] startTag[0,8]
        attributes: Attribute[3,7] name="id" value="a" name[3,5] value[6,7]
        childNodes: Element[8,11] name="b" name[9,10] content[11,11] startTag[8,11]
      childNodes[1]: Element[11,27] name="p" name[12,13] content[19,27] startTag[11,19]
        attributes: Attribute[14,18] name="id" value="b" name[14,16] value[17,18]
        childNodes: Text[23,27] value="TEST"
```

## parses: errors

```
warning[0,8]:expected-doctype-but-got-start-tag warning[11,19]:unexpected-end-tag warning[19,23]:adoption-agency-1.2
```

## prints {"mode":"beautify"}: code

```
<p id="a"><b></b></p><p id="b">TEST</p>
```

## prints {"mode":"minify"}: code

```
<p id=a><b></b><p id=b>TEST
```

## prints {"mode":"copy"}: code

```
<p id=a><b><p id=b></b>TEST
```
