## tokenizes: tokens

```
attr[9,21|23,27|22,23|27,28]" attr[29,40|42,46|41,42|46,47]" open[0,48|1,8] text[48,49] close[49,59|51,58] end=59
```

## parses: tree

```
Document[0,59]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,59] name="marquee" name[1,8] content[48,49] startTag[0,48] endTag[49,59]
        attributes[0]: Attribute[9,28] name="scrollamount" value="0010" name[9,21] value[23,27]
        attributes[1]: Attribute[29,47] name="scrolldelay" value="0085" name[29,40] value[42,46]
        childNodes: Text[48,49] value="x"
```

## parses: errors

```
warning[0,48]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<marquee scrollamount="0010" scrolldelay="0085">x</marquee>
```

## prints {"mode":"minify"}: code

```
<marquee scrollamount=10 scrolldelay=85>x</marquee>
```
