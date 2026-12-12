## tokenizes: tokens

```
attr[3,7|9,10|8,9|10,11]" open[0,12|1,2] text[12,13] attr[16,20|22,23|21,22|23,24]" open[13,25|14,15] text[25,26] end=26
```

## parses: tree

```
Document[0,26]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,25] name="a" name[1,2] content[12,25] startTag[0,12]
        attributes: Attribute[3,11] name="href" value="1" name[3,7] value[9,10]
        childNodes: Text[12,13] value="x"
      childNodes[1]: Element[13,26] name="a" name[14,15] content[25,26] startTag[13,25]
        attributes: Attribute[16,24] name="href" value="2" name[16,20] value[22,23]
        childNodes: Text[25,26] value="y"
```

## parses: errors

```
warning[0,12]:expected-doctype-but-got-start-tag warning[13,25]:unexpected-start-tag-implies-end-tag warning[26,26]:expected-closing-tag-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<a href="1">x</a><a href="2">y</a>
```

## prints {"mode":"minify"}: code

```
<a href=1>x</a><a href=2>y</a>
```

## prints {"mode":"copy"}: code

```
<a href="1">x<a href="2">y
```
