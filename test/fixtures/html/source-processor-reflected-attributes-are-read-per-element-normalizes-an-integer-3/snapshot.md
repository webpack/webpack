## tokenizes: tokens

```
attr[5,16|18,22|17,18|22,23]" open[0,24|1,4] text[24,25] close[25,31|27,30] end=31
```

## parses: tree

```
Document[0,31]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,31] name="div" name[1,4] content[24,25] startTag[0,24] endTag[25,31]
        attributes: Attribute[5,23] name="scrolldelay" value="0085" name[5,16] value[18,22]
        childNodes: Text[24,25] value="x"
```

## parses: errors

```
warning[0,24]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<div scrolldelay="0085">x</div>
```

## prints {"mode":"minify"}: code

```
<div scrolldelay=0085>x</div>
```
