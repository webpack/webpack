## tokenizes: tokens

```
open[0,5|1,4] attr[13,20|22,29|21,22|29,30]" open[5,32|6,12|30,31]/ close[32,38|34,37] end=38
```

## parses: tree

```
Document[0,38]
  childNodes: Element[0,38] name="svg" name[1,4] content[5,32] startTag[0,5] endTag[32,38]
    childNodes: Element[5,32] name="custom" selfClosing name[6,12] content[32,32] startTag[5,32]
      attributes: Attribute[13,30] name="opacity" value="+000.50" name[13,20] value[22,29]
```

## prints {"mode":"beautify"}: code

```
<svg><custom opacity="+000.50"/></svg>
```

## prints {"mode":"minify","xml":false,"shortenSvgNumbers":true,"shortenSvgColors":true,"shortenSvgPathData":true,"removeEmptyElements":true}: code

```
<svg><custom opacity=.5 /></svg>
```
