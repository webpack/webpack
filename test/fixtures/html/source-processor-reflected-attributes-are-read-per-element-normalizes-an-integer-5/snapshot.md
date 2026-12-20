## tokenizes: tokens

```
attr[5,11|13,16|12,13|16,17]" open[0,18|1,4] text[18,19] close[19,25|21,24] end=25
```

## parses: tree

```
Document[0,25]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,25] name="div" name[1,4] content[18,19] startTag[0,18] endTag[19,25]
        attributes: Attribute[5,17] name="hspace" value="007" name[5,11] value[13,16]
        childNodes: Text[18,19] value="x"
```

## parses: errors

```
warning[0,18]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<div hspace="007">x</div>
```

## prints {"mode":"minify"}: code

```
<div hspace=007>x</div>
```
