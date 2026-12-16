## tokenizes: tokens

```
attr[5,8|10,28|9,10|28,29]" attr[31,37|39,97|38,39|97,98]" attr[100,105|107,138|106,107|138,139]" attr[140,143|145,145|144,145|145,146]" open[0,148|1,4|146,147]/ text[148,149] attr[154,157|159,177|158,159|177,178]" attr[180,186|188,308|187,188|308,309]" attr[311,316|318,349|317,318|349,350]" attr[351,354|356,356|355,356|356,357]" open[149,359|150,153|357,358]/ text[359,360] attr[365,368|370,388|369,370|388,389]" attr[391,397|399,519|398,399|519,520]" attr[522,527|529,560|528,529|560,561]" attr[562,565|567,567|566,567|567,568]" open[360,570|361,364|568,569]/ text[570,571] attr[577,583|585,634|584,585|634,635]" open[571,636|572,575] text[636,637] comment[637,651|641,648|637,641]<!-- text[651,652] attr[657,662|664,697|663,664|697,698]" attr[699,705|707,1440|706,707|1440,1441]" attr[1442,1445|1447,1489|1446,1447|1489,1490]" attr[1491,1494|1496,1496|1495,1496|1496,1497]" open[652,1498|653,656] text[1498,1499] end=1499
```

## parses: tree

```
Document[0,1499]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,148] name="img" selfClosing name[1,4] content[148,148] startTag[0,148]
        attributes[0]: Attribute[5,29] name="src" value="/assets/visual.png" name[5,8] value[10,28]
        attributes[1]: Attribute[31,98] name="srcset" value="/assets/visual@0.5.png  400w, /assets/visual.png      805w" name[31,37] value[39,97]
        attributes[2]: Attribute[100,139] name="sizes" value="(max-width: 66rem) 100vw, 66rem" name[100,105] value[107,138]
        attributes[3]: Attribute[140,146] name="alt" name[140,143] value[145,145]
      childNodes[1]: Text[148,149] value="\n"
      childNodes[2]: Element[149,359] name="img" selfClosing name[150,153] content[359,359] startTag[149,359]
        attributes[0]: Attribute[154,178] name="src" value="/assets/visual.png" name[154,157] value[159,177]
        attributes[1]: Attribute[180,309] name="srcset" value="/assets/visual@0.5.png  400w, /assets/visual.png      805w,\t/assets/visual@2x.png   1610w,\t/assets/visual@3x.png   2415w" name[180,186] value[188,308]
        attributes[2]: Attribute[311,350] name="sizes" value="(max-width: 66rem) 100vw, 66rem" name[311,316] value[318,349]
        attributes[3]: Attribute[351,357] name="alt" name[351,354] value[356,356]
      childNodes[3]: Text[359,360] value="\n"
      childNodes[4]: Element[360,570] name="img" selfClosing name[361,364] content[570,570] startTag[360,570]
        attributes[0]: Attribute[365,389] name="src" value="/assets/visual.png" name[365,368] value[370,388]
        attributes[1]: Attribute[391,520] name="srcset" value="/assets/visual@0.5.png  0.5x, /assets/visual.png      1111x,\t/assets/visual@2x.png   2x,\t/assets/visual@3x.png   3.3333x" name[391,397] value[399,519]
        attributes[2]: Attribute[522,561] name="sizes" value="(max-width: 66rem) 100vw, 66rem" name[522,527] value[529,560]
        attributes[3]: Attribute[562,568] name="alt" name[562,565] value[567,567]
      childNodes[5]: Text[570,571] value="\n"
      childNodes[6]: Element[571,636] name="img" selfClosing name[572,575] content[636,636] startTag[571,636]
        attributes: Attribute[577,635] name="srcset" value="\n             /media/examples/surfer-240-200.jpg\n" name[577,583] value[585,634]
      childNodes[7]: Text[636,637] value="\n"
      childNodes[8]: Comment[637,651] value=" #8150 "
      childNodes[9]: Text[651,652] value="\n"
      childNodes[10]: Element[652,1498] name="img" selfClosing name[653,656] content[1498,1498] startTag[652,1498]
        attributes[0]: Attribute[657,698] name="sizes" value="(max-width: 1400px) 100vw, 1400px" name[657,662] value[664,697]
        attributes[1]: Attribute[699,1441] name="srcset" value="\n_20200401_145009_szrhju_c_scale,w_200.jpg 200w,\n_20200401_145009_szrhju_c_scale,w_379.jpg 379w,\n_20200401_145009_szrhju_c_scale,w_515.jpg 515w,\n_20200401_145009_szrhju_c_scale,w_630.jpg 630w,\n_20200401_145009_szrhju_c_scale,w_731.jpg 731w,\n_20200401_145009_szrhju_c_scale,w_828.jpg 828w,\n_20200401_145009_szrhju_c_scale,w_921.jpg 921w,\n_20200401_145009_szrhju_c_scale,w_995.jpg 995w,\n_20200401_145009_szrhju_c_scale,w_1072.jpg 1072w,\n_20200401_145009_szrhju_c_scale,w_1145.jpg 1145w,\n_20200401_145009_szrhju_c_scale,w_1216.jpg 1216w,\n_20200401_145009_szrhju_c_scale,w_1284.jpg 1284w,\n_20200401_145009_szrhju_c_scale,w_1350.jpg 1350w,\n_20200401_145009_szrhju_c_scale,w_1398.jpg 1398w,\n_20200401_145009_szrhju_c_scale,w_1400.jpg 1400w" name[699,705] value[707,1440]
        attributes[2]: Attribute[1442,1490] name="src" value="_20200401_145009_szrhju_c_scale,w_1400.jpg" name[1442,1445] value[1447,1489]
        attributes[3]: Attribute[1491,1497] name="alt" name[1491,1494] value[1496,1496]
      childNodes[11]: Text[1498,1499] value="\n"
```

## parses: errors

```
warning[0,148]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<img
  src="/assets/visual.png"
  srcset="/assets/visual@0.5.png 400w, /assets/visual.png 805w"
  sizes="(max-width: 66rem) 100vw, 66rem"
  alt=""
/>
<img
  src="/assets/visual.png"
  srcset="
    /assets/visual@0.5.png  400w,
    /assets/visual.png      805w,
    /assets/visual@2x.png  1610w,
    /assets/visual@3x.png  2415w
  "
  sizes="(max-width: 66rem) 100vw, 66rem"
  alt=""
/>
<img
  src="/assets/visual.png"
  srcset="
    /assets/visual@0.5.png    0.5x,
    /assets/visual.png     1111x,
    /assets/visual@2x.png     2x,
    /assets/visual@3x.png     3.3333x
  "
  sizes="(max-width: 66rem) 100vw, 66rem"
  alt=""
/>
<img srcset="/media/examples/surfer-240-200.jpg" />
<!-- #8150 -->
<img
  sizes="(max-width: 1400px) 100vw, 1400px"
  srcset="
    _20200401_145009_szrhju_c_scale,w_200.jpg   200w,
    _20200401_145009_szrhju_c_scale,w_379.jpg   379w,
    _20200401_145009_szrhju_c_scale,w_515.jpg   515w,
    _20200401_145009_szrhju_c_scale,w_630.jpg   630w,
    _20200401_145009_szrhju_c_scale,w_731.jpg   731w,
    _20200401_145009_szrhju_c_scale,w_828.jpg   828w,
    _20200401_145009_szrhju_c_scale,w_921.jpg   921w,
    _20200401_145009_szrhju_c_scale,w_995.jpg   995w,
    _20200401_145009_szrhju_c_scale,w_1072.jpg 1072w,
    _20200401_145009_szrhju_c_scale,w_1145.jpg 1145w,
    _20200401_145009_szrhju_c_scale,w_1216.jpg 1216w,
    _20200401_145009_szrhju_c_scale,w_1284.jpg 1284w,
    _20200401_145009_szrhju_c_scale,w_1350.jpg 1350w,
    _20200401_145009_szrhju_c_scale,w_1398.jpg 1398w,
    _20200401_145009_szrhju_c_scale,w_1400.jpg 1400w
  "
  src="_20200401_145009_szrhju_c_scale,w_1400.jpg"
  alt=""
/>

```

## prints {"mode":"minify"}: code

```
<img src=/assets/visual.png srcset="/assets/visual@0.5.png 400w,/assets/visual.png 805w" sizes="(max-width: 66rem) 100vw,66rem" alt>
<img src=/assets/visual.png srcset="/assets/visual@0.5.png 400w,/assets/visual.png 805w,/assets/visual@2x.png 1610w,/assets/visual@3x.png 2415w" sizes="(max-width: 66rem) 100vw,66rem" alt>
<img src=/assets/visual.png srcset="/assets/visual@0.5.png 0.5x,/assets/visual.png 1111x,/assets/visual@2x.png 2x,/assets/visual@3x.png 3.3333x" sizes="(max-width: 66rem) 100vw,66rem" alt>
<img srcset=/media/examples/surfer-240-200.jpg>
<!-- #8150 -->
<img sizes="(max-width: 1400px) 100vw,1400px" srcset="_20200401_145009_szrhju_c_scale,w_200.jpg 200w,_20200401_145009_szrhju_c_scale,w_379.jpg 379w,_20200401_145009_szrhju_c_scale,w_515.jpg 515w,_20200401_145009_szrhju_c_scale,w_630.jpg 630w,_20200401_145009_szrhju_c_scale,w_731.jpg 731w,_20200401_145009_szrhju_c_scale,w_828.jpg 828w,_20200401_145009_szrhju_c_scale,w_921.jpg 921w,_20200401_145009_szrhju_c_scale,w_995.jpg 995w,_20200401_145009_szrhju_c_scale,w_1072.jpg 1072w,_20200401_145009_szrhju_c_scale,w_1145.jpg 1145w,_20200401_145009_szrhju_c_scale,w_1216.jpg 1216w,_20200401_145009_szrhju_c_scale,w_1284.jpg 1284w,_20200401_145009_szrhju_c_scale,w_1350.jpg 1350w,_20200401_145009_szrhju_c_scale,w_1398.jpg 1398w,_20200401_145009_szrhju_c_scale,w_1400.jpg 1400w" src=_20200401_145009_szrhju_c_scale,w_1400.jpg alt>

```

## prints {"mode":"copy"}: code

```
<img src="/assets/visual.png" 
srcset="/assets/visual@0.5.png  400w, /assets/visual.png      805w" 
sizes="(max-width: 66rem) 100vw, 66rem" alt=""/>
<img src="/assets/visual.png" 
srcset="/assets/visual@0.5.png  400w, /assets/visual.png      805w,	/assets/visual@2x.png   1610w,	/assets/visual@3x.png   2415w" 
sizes="(max-width: 66rem) 100vw, 66rem" alt=""/>
<img src="/assets/visual.png" 
srcset="/assets/visual@0.5.png  0.5x, /assets/visual.png      1111x,	/assets/visual@2x.png   2x,	/assets/visual@3x.png   3.3333x" 
sizes="(max-width: 66rem) 100vw, 66rem" alt=""/>
<img

srcset="
             /media/examples/surfer-240-200.jpg
">
<!-- #8150 -->
<img
sizes="(max-width: 1400px) 100vw, 1400px"
srcset="
_20200401_145009_szrhju_c_scale,w_200.jpg 200w,
_20200401_145009_szrhju_c_scale,w_379.jpg 379w,
_20200401_145009_szrhju_c_scale,w_515.jpg 515w,
_20200401_145009_szrhju_c_scale,w_630.jpg 630w,
_20200401_145009_szrhju_c_scale,w_731.jpg 731w,
_20200401_145009_szrhju_c_scale,w_828.jpg 828w,
_20200401_145009_szrhju_c_scale,w_921.jpg 921w,
_20200401_145009_szrhju_c_scale,w_995.jpg 995w,
_20200401_145009_szrhju_c_scale,w_1072.jpg 1072w,
_20200401_145009_szrhju_c_scale,w_1145.jpg 1145w,
_20200401_145009_szrhju_c_scale,w_1216.jpg 1216w,
_20200401_145009_szrhju_c_scale,w_1284.jpg 1284w,
_20200401_145009_szrhju_c_scale,w_1350.jpg 1350w,
_20200401_145009_szrhju_c_scale,w_1398.jpg 1398w,
_20200401_145009_szrhju_c_scale,w_1400.jpg 1400w"
src="_20200401_145009_szrhju_c_scale,w_1400.jpg"
alt="">

```
