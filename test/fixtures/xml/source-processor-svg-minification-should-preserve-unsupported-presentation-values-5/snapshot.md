## tokenizes: tokens

```
attr[5,12|14,21|13,14|21,22]" open[0,23|1,4] close[23,29|25,28] end=29
```

## parses: tree

```
Document[0,29]
  childNodes: Element[0,29] name="div" name[1,4] content[23,23] startTag[0,23] endTag[23,29]
    attributes: Attribute[5,22] name="opacity" value="+000.50" name[5,12] value[14,21]
```

## prints {"mode":"beautify"}: code

```
<div opacity="+000.50"></div>
```

## prints {"mode":"minify"}: code

```
<div opacity="+000.50"/>
```

## prints {"mode":"minify","xml":false,"shortenSvgNumbers":true,"shortenSvgColors":true,"shortenSvgPathData":true,"removeEmptyElements":true}: code

```
<div opacity=+000.50></div>
```
