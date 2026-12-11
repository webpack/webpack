## tokenizes: tokens

```
attr[9,18|20,29|19,20|29,30]" open[0,31|1,8] text[31,32] close[32,42|34,41] end=42
```

## parses: tree

```
Document[0,42]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,42] name="marquee" name[1,8] content[31,32] startTag[0,31] endTag[32,42]
        attributes: Attribute[9,30] name="truespeed" value="truespeed" name[9,18] value[20,29]
        childNodes: Text[31,32] value="x"
```

## parses: errors

```
warning[0,31]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<marquee truespeed="truespeed">x</marquee>
```

## prints {"mode":"minify"}: code

```
<marquee truespeed>x</marquee>
```
