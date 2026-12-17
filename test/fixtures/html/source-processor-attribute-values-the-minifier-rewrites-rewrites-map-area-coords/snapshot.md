## tokenizes: tokens

```
open[0,5|1,4] attr[11,17|19,26|18,19|26,27]' open[5,28|6,10] close[28,34|30,33] end=34
```

## parses: tree

```
Document[0,34]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,34] name="map" name[1,4] content[5,28] startTag[0,5] endTag[28,34]
        childNodes: Element[5,28] name="area" selfClosing name[6,10] content[28,28] startTag[5,28]
          attributes: Attribute[11,27] name="coords" value=" 1 , 2 " name[11,17] value[19,26]
```

## parses: errors

```
warning[0,5]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<map><area coords=" 1 , 2 " /></map>
```

## prints {"mode":"minify"}: code

```
<map><area coords=1,2></map>
```

## prints {"mode":"copy"}: code

```
<map><area coords=' 1 , 2 '></map>
```
