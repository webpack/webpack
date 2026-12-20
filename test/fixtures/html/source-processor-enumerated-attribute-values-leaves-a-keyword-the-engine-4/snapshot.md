## tokenizes: tokens

```
open[0,5|1,4] attr[11,16|18,22|17,18|22,23]" open[5,24|6,10] close[24,30|26,29] end=30
```

## parses: tree

```
Document[0,30]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,30] name="map" name[1,4] content[5,24] startTag[0,5] endTag[24,30]
        childNodes: Element[5,24] name="area" selfClosing name[6,10] content[24,24] startTag[5,24]
          attributes: Attribute[11,23] name="shape" value="RECT" name[11,16] value[18,22]
```

## parses: errors

```
warning[0,5]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<map><area shape="RECT" /></map>
```

## prints {"mode":"minify"}: code

```
<map><area shape=RECT></map>
```

## prints {"mode":"copy"}: code

```
<map><area shape="RECT"></map>
```
