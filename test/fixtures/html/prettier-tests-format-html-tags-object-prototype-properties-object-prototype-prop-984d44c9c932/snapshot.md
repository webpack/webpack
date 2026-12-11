## tokenizes: tokens

```
open[0,13|1,12] text[13,24] close[24,38|26,37] text[38,39] open[39,55|40,54] text[55,69] close[69,86|71,85] text[86,87] open[87,102|88,101] text[102,115] close[115,131|117,130] text[131,132] open[132,154|133,153] text[154,174] close[174,197|176,196] text[197,198] open[198,214|199,213] text[214,228] close[228,245|230,244] text[245,246] open[246,256|247,255] text[256,264] close[264,275|266,274] text[275,276] open[276,285|277,284] text[285,292] close[292,302|294,301] text[302,303] comment[303,365|307,362|303,307]<!-- text[365,366] comment[366,428|370,425|366,370]<!-- text[428,429] comment[429,491|433,488|429,433]<!-- text[491,492] comment[492,554|496,551|492,496]<!-- text[554,555] comment[555,596|559,593|555,559]<!-- text[596,597] end=597
```

## parses: tree

```
Document[0,597]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,38] name="constructor" name[1,12] content[13,24] startTag[0,13] endTag[24,38]
        childNodes: Text[13,24] value="constructor"
      childNodes[1]: Text[38,39] value="\n"
      childNodes[2]: Element[39,86] name="hasownproperty" name[40,54] content[55,69] startTag[39,55] endTag[69,86]
        childNodes: Text[55,69] value="hasOwnProperty"
      childNodes[3]: Text[86,87] value="\n"
      childNodes[4]: Element[87,131] name="isprototypeof" name[88,101] content[102,115] startTag[87,102] endTag[115,131]
        childNodes: Text[102,115] value="isPrototypeOf"
      childNodes[5]: Text[131,132] value="\n"
      childNodes[6]: Element[132,197] name="propertyisenumerable" name[133,153] content[154,174] startTag[132,154] endTag[174,197]
        childNodes: Text[154,174] value="propertyIsEnumerable"
      childNodes[7]: Text[197,198] value="\n"
      childNodes[8]: Element[198,245] name="tolocalestring" name[199,213] content[214,228] startTag[198,214] endTag[228,245]
        childNodes: Text[214,228] value="toLocaleString"
      childNodes[9]: Text[245,246] value="\n"
      childNodes[10]: Element[246,275] name="tostring" name[247,255] content[256,264] startTag[246,256] endTag[264,275]
        childNodes: Text[256,264] value="toString"
      childNodes[11]: Text[275,276] value="\n"
      childNodes[12]: Element[276,302] name="valueof" name[277,284] content[285,292] startTag[276,285] endTag[292,302]
        childNodes: Text[285,292] value="valueOf"
      childNodes[13]: Text[302,303] value="\n"
      childNodes[14]: Comment[303,365] value=" <__defineGetter__>__defineGetter__</__defineGetter__> "
      childNodes[15]: Text[365,366] value="\n"
      childNodes[16]: Comment[366,428] value=" <__defineSetter__>__defineSetter__</__defineSetter__> "
      childNodes[17]: Text[428,429] value="\n"
      childNodes[18]: Comment[429,491] value=" <__lookupGetter__>__lookupGetter__</__lookupGetter__> "
      childNodes[19]: Text[491,492] value="\n"
      childNodes[20]: Comment[492,554] value=" <__lookupSetter__>__lookupSetter__</__lookupSetter__> "
      childNodes[21]: Text[554,555] value="\n"
      childNodes[22]: Comment[555,596] value=" <__proto__>__proto__</__proto__> "
      childNodes[23]: Text[596,597] value="\n"
```

## parses: errors

```
warning[0,13]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<constructor>constructor</constructor>
<hasOwnProperty>hasOwnProperty</hasOwnProperty>
<isPrototypeOf>isPrototypeOf</isPrototypeOf>
<propertyIsEnumerable>propertyIsEnumerable</propertyIsEnumerable>
<toLocaleString>toLocaleString</toLocaleString>
<toString>toString</toString>
<valueOf>valueOf</valueOf>
<!-- <__defineGetter__>__defineGetter__</__defineGetter__> -->
<!-- <__defineSetter__>__defineSetter__</__defineSetter__> -->
<!-- <__lookupGetter__>__lookupGetter__</__lookupGetter__> -->
<!-- <__lookupSetter__>__lookupSetter__</__lookupSetter__> -->
<!-- <__proto__>__proto__</__proto__> -->

```

## prints {"mode":"minify"}: code

```
<constructor>constructor</constructor>
<hasownproperty>hasOwnProperty</hasownproperty>
<isprototypeof>isPrototypeOf</isprototypeof>
<propertyisenumerable>propertyIsEnumerable</propertyisenumerable>
<tolocalestring>toLocaleString</tolocalestring>
<tostring>toString</tostring>
<valueof>valueOf</valueof>






```
