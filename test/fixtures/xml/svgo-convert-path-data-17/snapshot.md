## tokenizes: tokens

```
attr[5,10|12,15|11,12|15,16]" attr[17,23|25,28|24,25|28,29]" attr[30,37|39,50|38,39|50,51]" attr[52,57|59,85|58,59|85,86]" attr[87,98|100,128|99,100|128,129]" open[0,130|1,4] text[130,135] attr[141,142|144,346|143,144|346,347]" open[135,348|136,140] close[348,355|350,354] text[355,356] close[356,362|358,361] text[362,363] end=363
```

## parses: tree

```
Document[0,363]
  childNodes: Element[0,362] name="svg" name[1,4] content[130,356] startTag[0,130] endTag[356,362]
    attributes[0]: Attribute[5,16] name="width" value="100" name[5,10] value[12,15]
    attributes[1]: Attribute[17,29] name="height" value="100" name[17,23] value[25,28]
    attributes[2]: Attribute[30,51] name="viewBox" value="0 0 100 100" name[30,37] value[39,50]
    attributes[3]: Attribute[52,86] name="xmlns" value="http://www.w3.org/2000/svg" name[52,57] value[59,85]
    attributes[4]: Attribute[87,129] name="xmlns:xlink" value="http://www.w3.org/1999/xlink" name[87,98] value[100,128]
    childNodes[0]: Text[130,135] value="\n    "
    childNodes[1]: Element[135,355] name="path" name[136,140] content[348,348] startTag[135,348] endTag[348,355]
      attributes: Attribute[141,347] name="d" value="M33.027833,1.96545901 C33.097408,2.03503401 38.0413624,6.97898843 38.0413624,6.97898842 C38.0413625,6.97898834 38.0094318,4.0346712 38.0094318,4.0346712 L34,0.0252395624 L34,0 L13,0 L13,2 L33.062374,2 Z" name[141,142] value[144,346]
    childNodes[2]: Text[355,356] value="\n"
```

## prints {"mode":"beautify"}: code

```
<svg
  width="100" height="100" viewBox="0 0 100 100"
  xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink"
>
    <path
  d="M33.027833,1.96545901 C33.097408,2.03503401 38.0413624,6.97898843 38.0413624,6.97898842 C38.0413625,6.97898834 38.0094318,4.0346712 38.0094318,4.0346712 L34,0.0252395624 L34,0 L13,0 L13,2 L33.062374,2 Z"
></path>
</svg>
```

## prints {"mode":"minify"}: code

```
<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
    <path d="M33.027833,1.96545901 C33.097408,2.03503401 38.0413624,6.97898843 38.0413624,6.97898842 C38.0413625,6.97898834 38.0094318,4.0346712 38.0094318,4.0346712 L34,0.0252395624 L34,0 L13,0 L13,2 L33.062374,2 Z"/>
</svg>
```

## prints {"mode":"minify","collapseWhitespace":true,"shortenSvgPathData":true,"sortAttributes":true,"removeUnusedSvgNamespaces":true}: code

```
<svg height="100" viewBox="0 0 100 100" width="100" xmlns="http://www.w3.org/2000/svg"><path d="M33.027833 1.96545901C33.097408 2.03503401 38.0413624 6.97898843 38.0413624 6.97898842 38.0413625 6.97898834 38.0094318 4.0346712 38.0094318 4.0346712L34 .0252395624V0H13v2h20.062374"/></svg>
```

## prints {"mode":"copy"}: code

```
<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
    <path d="M33.027833,1.96545901 C33.097408,2.03503401 38.0413624,6.97898843 38.0413624,6.97898842 C38.0413625,6.97898834 38.0094318,4.0346712 38.0094318,4.0346712 L34,0.0252395624 L34,0 L13,0 L13,2 L33.062374,2 Z"></path>
</svg>

```
