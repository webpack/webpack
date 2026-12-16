## tokenizes: tokens

```
open[0,5|1,4] open[5,11|6,10] close[11,18|13,17] attr[24,26|27,28] open[18,29|19,23] close[29,36|31,35] close[36,42|38,41] end=42
```

## parses: tree

```
Document[0,42]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,42] name="div" name[1,4] content[5,36] startTag[0,5] endTag[36,42]
        childNodes[0]: Element[5,18] name="span" name[6,10] content[11,11] startTag[5,11] endTag[11,18]
        childNodes[1]: Element[18,36] name="span" name[19,23] content[29,29] startTag[18,29] endTag[29,36]
          attributes: Attribute[24,28] name="id" value="k" name[24,26] value[27,28]
```

## parses: errors

```
warning[0,5]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<div><span></span><span id="k"></span></div>
```

## prints {"mode":"minify","removeEmptyElements":true}: code

```
<div><span id=k></span></div>
```

## prints {"mode":"minify"}: code

```
<div><span></span><span id=k></span></div>
```

## prints {"mode":"copy"}: code

```
<div><span></span><span id=k></span></div>
```
