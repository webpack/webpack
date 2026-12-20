## tokenizes: tokens

```
attr[3,7|8,9] attr[10,14|16,21|15,16|21,22]" open[0,23|1,2] text[23,24] close[24,28|26,27] end=28
```

## parses: tree

```
Document[0,28]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,28] name="a" name[1,2] content[23,24] startTag[0,23] endTag[24,28]
        attributes[0]: Attribute[3,9] name="href" value="x" name[3,7] value[8,9]
        attributes[1]: Attribute[10,22] name="ping" value="/p /p" name[10,14] value[16,21]
        childNodes: Text[23,24] value="l"
```

## parses: errors

```
warning[0,23]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<a href="x" ping="/p /p">l</a>
```

## prints {"mode":"minify"}: code

```
<a href=x ping="/p /p">l</a>
```

## prints {"mode":"copy"}: code

```
<a href=x ping="/p /p">l</a>
```
