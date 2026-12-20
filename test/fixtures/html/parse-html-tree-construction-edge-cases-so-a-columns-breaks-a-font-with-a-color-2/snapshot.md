## tokenizes: tokens

```
open[0,5|1,4] attr[11,16|17,18] open[5,19|6,10] text[19,20] end=20
```

## parses: tree

```
Document[0,20]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,20] name="svg" svg name[1,4] content[5,20] startTag[0,5]
        childNodes: Element[5,20] name="font" svg name[6,10] content[19,20] startTag[5,19]
          attributes: Attribute[11,18] name="other" value="1" name[11,16] value[17,18]
          childNodes: Text[19,20] value="x"
```

## parses: errors

```
warning[0,5]:expected-doctype-but-got-start-tag warning[20,20]:expected-closing-tag-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<svg><font other="1">x</font></svg>
```

## prints {"mode":"copy"}: code

```
<svg><font other=1>x
```

## prints {"mode":"minify"}: code

```
<svg><font other=1>x</font></svg>
```
