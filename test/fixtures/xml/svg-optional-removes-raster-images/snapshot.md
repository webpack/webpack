## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" attr[40,51|53,81|52,53|81,82]" open[0,83|1,4] text[83,85] attr[92,96|98,107|97,98|107,108]" attr[109,114|116,117|115,116|117,118]" attr[119,125|127,128|126,127|128,129]" open[85,131|86,91|129,130]/ text[131,133] attr[140,150|152,162|151,152|162,163]" attr[164,169|171,172|170,171|172,173]" attr[174,180|182,183|181,182|183,184]" open[133,186|134,139|184,185]/ text[186,188] attr[195,199|201,229|200,201|229,230]" attr[231,236|238,239|237,238|239,240]" attr[241,247|249,250|248,249|250,251]" open[188,253|189,194|251,252]/ text[253,255] attr[262,266|268,279|267,268|279,280]" attr[281,286|288,289|287,288|289,290]" attr[291,297|299,300|298,299|300,301]" open[255,303|256,261|301,302]/ text[303,305] attr[312,317|319,320|318,319|320,321]" attr[322,328|330,331|329,330|331,332]" open[305,334|306,311|332,333]/ text[334,336] attr[343,347|349,416|348,349|416,417]" attr[418,423|425,426|424,425|426,427]" attr[428,434|436,437|435,436|437,438]" open[336,440|337,342|438,439]/ text[440,442] attr[449,453|455,471|454,455|471,472]" attr[473,478|480,481|479,480|481,482]" attr[483,489|491,492|490,491|492,493]" open[442,495|443,448|493,494]/ text[495,497] attr[504,508|510,523|509,510|523,524]" attr[525,530|532,533|531,532|533,534]" attr[535,541|543,544|542,543|544,545]" open[497,547|498,503|545,546]/ text[547,549] attr[556,560|562,587|561,562|587,588]" attr[589,594|596,597|595,596|597,598]" attr[599,605|607,608|606,607|608,609]" open[549,611|550,555|609,610]/ text[611,613] attr[620,624|626,633|625,626|633,634]" attr[635,640|642,643|641,642|643,644]" attr[645,651|653,654|652,653|654,655]" open[613,657|614,619|655,656]/ text[657,659] attr[666,670|672,682|671,672|682,683]" attr[684,694|696,708|695,696|708,709]" attr[710,715|717,718|716,717|718,719]" attr[720,726|728,729|727,728|729,730]" open[659,732|660,665|730,731]/ text[732,733] close[733,739|735,738] text[739,740] end=740
```

## parses: tree

```
Document[0,740]
  childNodes: Element[0,739] name="svg" name[1,4] content[83,733] startTag[0,83] endTag[733,739]
    attributes[0]: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    attributes[1]: Attribute[40,82] name="xmlns:xlink" value="http://www.w3.org/1999/xlink" name[40,51] value[53,81]
    childNodes[0]: Text[83,85] value="\n\t"
    childNodes[1]: Element[85,131] name="image" selfClosing name[86,91] content[131,131] startTag[85,131]
      attributes[0]: Attribute[92,108] name="href" value="photo.PNG" name[92,96] value[98,107]
      attributes[1]: Attribute[109,118] name="width" value="1" name[109,114] value[116,117]
      attributes[2]: Attribute[119,129] name="height" value="1" name[119,125] value[127,128]
    childNodes[2]: Text[131,133] value="\n\t"
    childNodes[3]: Element[133,186] name="image" selfClosing name[134,139] content[186,186] startTag[133,186]
      attributes[0]: Attribute[140,163] name="xlink:href" value="photo.jpeg" name[140,150] value[152,162]
      attributes[1]: Attribute[164,173] name="width" value="1" name[164,169] value[171,172]
      attributes[2]: Attribute[174,184] name="height" value="1" name[174,180] value[182,183]
    childNodes[4]: Text[186,188] value="\n\t"
    childNodes[5]: Element[188,253] name="image" selfClosing name[189,194] content[253,253] startTag[188,253]
      attributes[0]: Attribute[195,230] name="href" value="data:image/gif;base64,R0lGOD" name[195,199] value[201,229]
      attributes[1]: Attribute[231,240] name="width" value="1" name[231,236] value[238,239]
      attributes[2]: Attribute[241,251] name="height" value="1" name[241,247] value[249,250]
    childNodes[6]: Text[253,255] value="\n\t"
    childNodes[7]: Element[255,303] name="image" selfClosing name[256,261] content[303,303] startTag[255,303]
      attributes[0]: Attribute[262,280] name="href" value="drawing.svg" name[262,266] value[268,279]
      attributes[1]: Attribute[281,290] name="width" value="1" name[281,286] value[288,289]
      attributes[2]: Attribute[291,301] name="height" value="1" name[291,297] value[299,300]
    childNodes[8]: Text[303,305] value="\n\t"
    childNodes[9]: Element[305,334] name="image" selfClosing name[306,311] content[334,334] startTag[305,334]
      attributes[0]: Attribute[312,321] name="width" value="1" name[312,317] value[319,320]
      attributes[1]: Attribute[322,332] name="height" value="1" name[322,328] value[330,331]
    childNodes[10]: Text[334,336] value="\n\t"
    childNodes[11]: Element[336,440] name="image" selfClosing name[337,342] content[440,440] startTag[336,440]
      attributes[0]: Attribute[343,417] name="href" value="data:image/svg+xml,%3Csvg%3E%3Cdesc%3Elogo.png%3C/desc%3E%3C/svg%3E" name[343,347] value[349,416]
      attributes[1]: Attribute[418,427] name="width" value="1" name[418,423] value[425,426]
      attributes[2]: Attribute[428,438] name="height" value="1" name[428,434] value[436,437]
    childNodes[12]: Text[440,442] value="\n\t"
    childNodes[13]: Element[442,495] name="image" selfClosing name[443,448] content[495,495] startTag[442,495]
      attributes[0]: Attribute[449,472] name="href" value="icon.svg?v=a.png" name[449,453] value[455,471]
      attributes[1]: Attribute[473,482] name="width" value="1" name[473,478] value[480,481]
      attributes[2]: Attribute[483,493] name="height" value="1" name[483,489] value[491,492]
    childNodes[14]: Text[495,497] value="\n\t"
    childNodes[15]: Element[497,547] name="image" selfClosing name[498,503] content[547,547] startTag[497,547]
      attributes[0]: Attribute[504,524] name="href" value="photo.PNG?v=1" name[504,508] value[510,523]
      attributes[1]: Attribute[525,534] name="width" value="1" name[525,530] value[532,533]
      attributes[2]: Attribute[535,545] name="height" value="1" name[535,541] value[543,544]
    childNodes[16]: Text[547,549] value="\n\t"
    childNodes[17]: Element[549,611] name="image" selfClosing name[550,555] content[611,611] startTag[549,611]
      attributes[0]: Attribute[556,588] name="href" value="data:image/jpeg;base64,AA" name[556,560] value[562,587]
      attributes[1]: Attribute[589,598] name="width" value="1" name[589,594] value[596,597]
      attributes[2]: Attribute[599,609] name="height" value="1" name[599,605] value[607,608]
    childNodes[18]: Text[611,613] value="\n\t"
    childNodes[19]: Element[613,657] name="image" selfClosing name[614,619] content[657,657] startTag[613,657]
      attributes[0]: Attribute[620,634] name="href" value="a.png#x" name[620,624] value[626,633]
      attributes[1]: Attribute[635,644] name="width" value="1" name[635,640] value[642,643]
      attributes[2]: Attribute[645,655] name="height" value="1" name[645,651] value[653,654]
    childNodes[20]: Text[657,659] value="\n\t"
    childNodes[21]: Element[659,732] name="image" selfClosing name[660,665] content[732,732] startTag[659,732]
      attributes[0]: Attribute[666,683] name="href" value="vector.svg" name[666,670] value[672,682]
      attributes[1]: Attribute[684,709] name="xlink:href" value="fallback.png" name[684,694] value[696,708]
      attributes[2]: Attribute[710,719] name="width" value="1" name[710,715] value[717,718]
      attributes[3]: Attribute[720,730] name="height" value="1" name[720,726] value[728,729]
    childNodes[22]: Text[732,733] value="\n"
```

## prints {"mode":"beautify"}: code

```
<svg
  xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink"
>
	<image href="photo.PNG" width="1" height="1"/>
	<image xlink:href="photo.jpeg" width="1" height="1"/>
	<image href="data:image/gif;base64,R0lGOD" width="1" height="1"/>
	<image href="drawing.svg" width="1" height="1"/>
	<image width="1" height="1"/>
	<image
  href="data:image/svg+xml,%3Csvg%3E%3Cdesc%3Elogo.png%3C/desc%3E%3C/svg%3E"
  width="1" height="1"
/>
	<image href="icon.svg?v=a.png" width="1" height="1"/>
	<image href="photo.PNG?v=1" width="1" height="1"/>
	<image href="data:image/jpeg;base64,AA" width="1" height="1"/>
	<image href="a.png#x" width="1" height="1"/>
	<image href="vector.svg" xlink:href="fallback.png" width="1" height="1"/>
</svg>
```

## prints {"mode":"minify","collapseWhitespace":true,"removeSvgRasterImages":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink"><image href="drawing.svg" width="1" height="1"/><image width="1" height="1"/><image href="data:image/svg+xml,%3Csvg%3E%3Cdesc%3Elogo.png%3C/desc%3E%3C/svg%3E" width="1" height="1"/><image href="icon.svg?v=a.png" width="1" height="1"/><image href="vector.svg" xlink:href="fallback.png" width="1" height="1"/></svg>
```

## prints {"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
	<image href="photo.PNG" width="1" height="1"/>
	<image xlink:href="photo.jpeg" width="1" height="1"/>
	<image href="data:image/gif;base64,R0lGOD" width="1" height="1"/>
	<image href="drawing.svg" width="1" height="1"/>
	<image width="1" height="1"/>
	<image href="data:image/svg+xml,%3Csvg%3E%3Cdesc%3Elogo.png%3C/desc%3E%3C/svg%3E" width="1" height="1"/>
	<image href="icon.svg?v=a.png" width="1" height="1"/>
	<image href="photo.PNG?v=1" width="1" height="1"/>
	<image href="data:image/jpeg;base64,AA" width="1" height="1"/>
	<image href="a.png#x" width="1" height="1"/>
	<image href="vector.svg" xlink:href="fallback.png" width="1" height="1"/>
</svg>
```

## prints {"mode":"copy"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
	<image href="photo.PNG" width="1" height="1"/>
	<image xlink:href="photo.jpeg" width="1" height="1"/>
	<image href="data:image/gif;base64,R0lGOD" width="1" height="1"/>
	<image href="drawing.svg" width="1" height="1"/>
	<image width="1" height="1"/>
	<image href="data:image/svg+xml,%3Csvg%3E%3Cdesc%3Elogo.png%3C/desc%3E%3C/svg%3E" width="1" height="1"/>
	<image href="icon.svg?v=a.png" width="1" height="1"/>
	<image href="photo.PNG?v=1" width="1" height="1"/>
	<image href="data:image/jpeg;base64,AA" width="1" height="1"/>
	<image href="a.png#x" width="1" height="1"/>
	<image href="vector.svg" xlink:href="fallback.png" width="1" height="1"/>
</svg>

```
