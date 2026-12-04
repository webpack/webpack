## tokenizes: tokens

```
length 447042, sha256 7664e0d5370beeb2
open[0,3|1,2] attr[6,7|9,10|8,9|10,11]" attr[12,13|15,17|14,15|17,18]" open[3,20|4,5|18,19]/ attr[23,24|26,27|25,26|27,28]" attr[29,30|32,34|31,32|34,35]" open[20,37|21,22|35,36]/ attr[40,41|43,44|42,
…
6759]/ attr[66763,66764|66766,66770|66765,66766|66770,66771]" attr[66772,66773|66775,66780|66774,66775|66780,66781]" open[66760,66783|66761,66762|66781,66782]/ close[66783,66787|66785,66786] end=66787
```

## parses: tree

```
length 981867, sha256 44543a7ce1600a2f
Document[0,66787]
  childNodes: Element[0,66787] name="r" name[1,2] content[3,66783] startTag[0,3] endTag[66783,66787]
    childNodes[0]: Element[3,20] name="a" selfClosing name[4,5] content[20,20] st
…
attributes[0]: Attribute[66763,66771] name="b" value="2999" name[66763,66764] value[66766,66770]
      attributes[1]: Attribute[66772,66781] name="c" value="2999x" name[66772,66773] value[66775,66780]
```

## prints {"xml":true,"mode":"minify"}: code

```
length 66787, sha256 806447dbae2b38f0
<r><a b="0" c="0x"/><a b="1" c="1x"/><a b="2" c="2x"/><a b="3" c="3x"/><a b="4" c="4x"/><a b="5" c="5x"/><a b="6" c="6x"/><a b="7" c="7x"/><a b="8" c="8x"/><a b="9" c="9x"/><a b="10" c="10x"/><a b="11
…
 c="2991x"/><a b="2992" c="2992x"/><a b="2993" c="2993x"/><a b="2994" c="2994x"/><a b="2995" c="2995x"/><a b="2996" c="2996x"/><a b="2997" c="2997x"/><a b="2998" c="2998x"/><a b="2999" c="2999x"/></r>
```
