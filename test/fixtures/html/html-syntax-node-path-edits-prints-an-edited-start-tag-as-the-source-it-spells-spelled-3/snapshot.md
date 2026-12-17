## tokenizes: tokens

```
attr[3,6|8,9|7,8|9,10]' attr[11,17|-1,-1] open[0,18|1,2] text[18,19] close[19,23|21,22] end=23
```

## parses: tree

```
Document[0,23]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,23] name="p" name[1,2] content[18,19] startTag[0,18] endTag[19,23]
        attributes[0]: Attribute[3,10] name="alt" value="x" name[3,6] value[8,9]
        attributes[1]: Attribute[11,17] name="hidden" name[11,17]
        childNodes: Text[18,19] value="y"
```

## parses: errors

```
warning[0,18]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<p alt="x" hidden>y</p>
```

## prints {"mode":"minify"}: code

```
<p alt=x hidden>y
```

## prints {"mode":"copy"}: code

```
<p alt='x' hidden>y</p>
```
