## tokenizes: tokens

```
open[0,5|1,4] attr[8,17|19,59|18,19|59,60]" open[5,61|6,7] attr[79,92|94,103|93,94|103,104]" attr[105,109|111,116|110,111|116,117]" attr[118,120|122,123|121,122|123,124]" attr[125,128|130,132|129,130|132,133]" attr[134,142|144,147|143,144|147,148]" open[61,150|62,78|148,149]/ close[150,154|152,153] close[154,160|156,159] end=160
```

## parses: tree

```
Document[0,160]
  childNodes: Element[0,160] name="svg" name[1,4] content[5,154] startTag[0,5] endTag[154,160]
    childNodes: Element[5,154] name="g" name[6,7] content[61,150] startTag[5,61] endTag[150,154]
      attributes: Attribute[8,60] name="transform" value="translate(5 0) scale(2 2) rotate(30 0 0)" name[8,17] value[19,59]
      childNodes: Element[61,150] name="animateTransform" selfClosing name[62,78] content[150,150] startTag[61,150]
        attributes[0]: Attribute[79,104] name="attributeName" value="transform" name[79,92] value[94,103]
        attributes[1]: Attribute[105,117] name="type" value="scale" name[105,109] value[111,116]
        attributes[2]: Attribute[118,124] name="by" value="3" name[118,120] value[122,123]
        attributes[3]: Attribute[125,133] name="dur" value="2s" name[125,128] value[130,132]
        attributes[4]: Attribute[134,148] name="additive" value="sum" name[134,142] value[144,147]
```

## prints {"mode":"beautify"}: code

```
<svg><g transform="translate(5 0) scale(2 2) rotate(30 0 0)"><animateTransform
  attributeName="transform" type="scale" by="3" dur="2s" additive="sum"
/></g></svg>
```

## prints {"mode":"minify"}: code

```
<svg><g transform="translate(5 0) scale(2 2) rotate(30 0 0)"><animateTransform attributeName="transform" type="scale" by="3" dur="2s" additive="sum"/></g></svg>
```

## prints {"mode":"copy"}: code

```
<svg><g transform="translate(5 0) scale(2 2) rotate(30 0 0)"><animateTransform attributeName="transform" type="scale" by="3" dur="2s" additive="sum"/></g></svg>
```

## prints {"mode":"minify","shortenSvgNumbers":true,"xml":false}: code

```
<svg><g transform="translate(5) scale(2) rotate(30)"><animateTransform attributeName=transform type=scale by=3 dur=2s additive=sum /></g></svg>
```

## prints {"mode":"minify","shortenSvgNumbers":true,"xml":false,"print":"processAsync"}: code

```
<svg><g transform="translate(5) scale(2) rotate(30)"><animateTransform attributeName=transform type=scale by=3 dur=2s additive=sum /></g></svg>
```

## prints {"mode":"minify","shortenSvgNumbers":false,"xml":false}: code

```
<svg><g transform="translate(5 0) scale(2 2) rotate(30 0 0)"><animateTransform attributeName=transform type=scale by=3 dur=2s additive=sum /></g></svg>
```
