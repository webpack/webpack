## tokenizes: tokens

```
open[0,5|1,4] attr[11,16|18,28|17,18|28,29]" open[5,30|6,10] close[30,36|32,35] end=36
```

## parses: tree

```
Document[0,36]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,36] name="map" name[1,4] content[5,30] startTag[0,5] endTag[30,36]
        childNodes: Element[5,30] name="area" selfClosing name[6,10] content[30,30] startTag[5,30]
          attributes: Attribute[11,29] name="shape" value="ZzCustomZz" name[11,16] value[18,28]
```

## parses: errors

```
warning[0,5]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<map><area shape="ZzCustomZz" /></map>
```

## prints {"mode":"minify"}: code

```
<map><area shape=ZzCustomZz></map>
```

## prints {"mode":"minify","removeRedundantAttributes":"all"}: code

```
<map><area shape=ZzCustomZz></map>
```

## prints {"mode":"copy"}: code

```
<map><area shape="ZzCustomZz"></map>
```
