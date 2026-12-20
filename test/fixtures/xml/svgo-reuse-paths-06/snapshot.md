## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" attr[42,53|55,83|54,55|83,84]" attr[85,92|94,123|93,94|123,124]" open[0,125|1,4] text[125,128] attr[131,140|142,159|141,142|159,160]" open[128,161|129,130] text[161,166] attr[169,171|173,174|172,173|174,175]" open[166,176|167,168] text[176,183] attr[189,191|193,194|192,193|194,195]" attr[196,200|202,206|201,202|206,207]" attr[208,209|211,221|210,211|221,222]" attr[223,232|234,254|233,234|254,255]" open[183,257|184,188|255,256]/ text[257,264] attr[269,279|281,283|280,281|283,284]" attr[285,290|292,293|291,292|293,294]" attr[295,301|303,304|302,303|304,305]" attr[306,315|317,328|316,317|328,329]" open[264,331|265,268|329,330]/ text[331,336] close[336,340|338,339] text[340,345] attr[350,360|362,364|361,362|364,365]" attr[366,371|373,374|372,373|374,375]" attr[376,382|384,385|383,384|385,386]" attr[387,396|398,408|397,398|408,409]" open[345,411|346,349|409,410]/ text[411,416] attr[421,431|433,435|432,433|435,436]" attr[437,442|444,445|443,444|445,446]" attr[447,453|455,456|454,455|456,457]" attr[458,467|469,480|468,469|480,481]" open[416,483|417,420|481,482]/ text[483,488] attr[493,503|505,507|504,505|507,508]" attr[509,514|516,517|515,516|517,518]" attr[519,525|527,528|526,527|528,529]" attr[530,539|541,552|540,541|552,553]" open[488,555|489,492|553,554]/ text[555,560] attr[565,575|577,579|576,577|579,580]" attr[581,586|588,589|587,588|589,590]" attr[591,597|599,600|598,599|600,601]" attr[602,611|613,625|612,613|625,626]" open[560,628|561,564|626,627]/ text[628,631] close[631,635|633,634] text[635,638] attr[644,646|648,649|647,648|649,650]" attr[651,655|657,661|656,657|661,662]" attr[663,664|666,676|665,666|676,677]" attr[678,687|689,709|688,689|709,710]" open[638,712|639,643|710,711]/ text[712,715] attr[720,730|732,734|731,732|734,735]" attr[736,741|743,744|742,743|744,745]" attr[746,752|754,755|753,754|755,756]" attr[757,766|768,779|767,768|779,780]" open[715,782|716,719|780,781]/ text[782,783] close[783,789|785,788] text[789,790] end=790
```

## parses: tree

```
Document[0,790]
  childNodes: Element[0,789] name="svg" name[1,4] content[125,783] startTag[0,125] endTag[783,789]
    attributes[0]: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    attributes[1]: Attribute[42,84] name="xmlns:xlink" value="http://www.w3.org/1999/xlink" name[42,53] value[55,83]
    attributes[2]: Attribute[85,124] name="viewBox" value="-29.947 60.987 69.975 102.505" name[85,92] value[94,123]
    childNodes[0]: Text[125,128] value="\n  "
    childNodes[1]: Element[128,635] name="g" name[129,130] content[161,631] startTag[128,161] endTag[631,635]
      attributes: Attribute[131,160] name="transform" value="translate(-59 64)" name[131,140] value[142,159]
      childNodes[0]: Text[161,166] value="\n    "
      childNodes[1]: Element[166,340] name="g" name[167,168] content[176,336] startTag[166,176] endTag[336,340]
        attributes: Attribute[169,175] name="id" value="b" name[169,171] value[173,174]
        childNodes[0]: Text[176,183] value="\n      "
        childNodes[1]: Element[183,257] name="path" selfClosing name[184,188] content[257,257] startTag[183,257]
          attributes[0]: Attribute[189,195] name="id" value="a" name[189,191] value[193,194]
          attributes[1]: Attribute[196,207] name="fill" value="#000" name[196,200] value[202,206]
          attributes[2]: Attribute[208,222] name="d" value="M0 0v1h.5Z" name[208,209] value[211,221]
          attributes[3]: Attribute[223,255] name="transform" value="rotate(18 3.157 -.5)" name[223,232] value[234,254]
        childNodes[2]: Text[257,264] value="\n      "
        childNodes[3]: Element[264,331] name="use" selfClosing name[265,268] content[331,331] startTag[264,331]
          attributes[0]: Attribute[269,284] name="xlink:href" value="#a" name[269,279] value[281,283]
          attributes[1]: Attribute[285,294] name="width" value="1" name[285,290] value[292,293]
          attributes[2]: Attribute[295,305] name="height" value="1" name[295,301] value[303,304]
          attributes[3]: Attribute[306,329] name="transform" value="scale(-1 1)" name[306,315] value[317,328]
        childNodes[4]: Text[331,336] value="\n    "
      childNodes[2]: Text[340,345] value="\n    "
      childNodes[3]: Element[345,411] name="use" selfClosing name[346,349] content[411,411] startTag[345,411]
        attributes[0]: Attribute[350,365] name="xlink:href" value="#b" name[350,360] value[362,364]
        attributes[1]: Attribute[366,375] name="width" value="1" name[366,371] value[373,374]
        attributes[2]: Attribute[376,386] name="height" value="1" name[376,382] value[384,385]
        attributes[3]: Attribute[387,409] name="transform" value="rotate(72)" name[387,396] value[398,408]
      childNodes[4]: Text[411,416] value="\n    "
      childNodes[5]: Element[416,483] name="use" selfClosing name[417,420] content[483,483] startTag[416,483]
        attributes[0]: Attribute[421,436] name="xlink:href" value="#b" name[421,431] value[433,435]
        attributes[1]: Attribute[437,446] name="width" value="1" name[437,442] value[444,445]
        attributes[2]: Attribute[447,457] name="height" value="1" name[447,453] value[455,456]
        attributes[3]: Attribute[458,481] name="transform" value="rotate(-72)" name[458,467] value[469,480]
      childNodes[6]: Text[483,488] value="\n    "
      childNodes[7]: Element[488,555] name="use" selfClosing name[489,492] content[555,555] startTag[488,555]
        attributes[0]: Attribute[493,508] name="xlink:href" value="#b" name[493,503] value[505,507]
        attributes[1]: Attribute[509,518] name="width" value="1" name[509,514] value[516,517]
        attributes[2]: Attribute[519,529] name="height" value="1" name[519,525] value[527,528]
        attributes[3]: Attribute[530,553] name="transform" value="rotate(144)" name[530,539] value[541,552]
      childNodes[8]: Text[555,560] value="\n    "
      childNodes[9]: Element[560,628] name="use" selfClosing name[561,564] content[628,628] startTag[560,628]
        attributes[0]: Attribute[565,580] name="xlink:href" value="#b" name[565,575] value[577,579]
        attributes[1]: Attribute[581,590] name="width" value="1" name[581,586] value[588,589]
        attributes[2]: Attribute[591,601] name="height" value="1" name[591,597] value[599,600]
        attributes[3]: Attribute[602,626] name="transform" value="rotate(-144)" name[602,611] value[613,625]
      childNodes[10]: Text[628,631] value="\n  "
    childNodes[2]: Text[635,638] value="\n  "
    childNodes[3]: Element[638,712] name="path" selfClosing name[639,643] content[712,712] startTag[638,712]
      attributes[0]: Attribute[644,650] name="id" value="c" name[644,646] value[648,649]
      attributes[1]: Attribute[651,662] name="fill" value="#000" name[651,655] value[657,661]
      attributes[2]: Attribute[663,677] name="d" value="M0 0v1h.5Z" name[663,664] value[666,676]
      attributes[3]: Attribute[678,710] name="transform" value="rotate(18 3.157 -.5)" name[678,687] value[689,709]
    childNodes[4]: Text[712,715] value="\n  "
    childNodes[5]: Element[715,782] name="use" selfClosing name[716,719] content[782,782] startTag[715,782]
      attributes[0]: Attribute[720,735] name="xlink:href" value="#c" name[720,730] value[732,734]
      attributes[1]: Attribute[736,745] name="width" value="1" name[736,741] value[743,744]
      attributes[2]: Attribute[746,756] name="height" value="1" name[746,752] value[754,755]
      attributes[3]: Attribute[757,780] name="transform" value="scale(-1 1)" name[757,766] value[768,779]
    childNodes[6]: Text[782,783] value="\n"
```

## prints {"mode":"beautify"}: code

```
<svg
  xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink"
  viewBox="-29.947 60.987 69.975 102.505"
>
  <g transform="translate(-59 64)">
    <g id="b">
      <path id="a" fill="#000" d="M0 0v1h.5Z" transform="rotate(18 3.157 -.5)"/>
      <use xlink:href="#a" width="1" height="1" transform="scale(-1 1)"/>
    </g>
    <use xlink:href="#b" width="1" height="1" transform="rotate(72)"/>
    <use xlink:href="#b" width="1" height="1" transform="rotate(-72)"/>
    <use xlink:href="#b" width="1" height="1" transform="rotate(144)"/>
    <use xlink:href="#b" width="1" height="1" transform="rotate(-144)"/>
  </g>
  <path id="c" fill="#000" d="M0 0v1h.5Z" transform="rotate(18 3.157 -.5)"/>
  <use xlink:href="#c" width="1" height="1" transform="scale(-1 1)"/>
</svg>
```

## prints {"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="-29.947 60.987 69.975 102.505">
  <g transform="translate(-59 64)">
    <g id="b">
      <path id="a" fill="#000" d="M0 0v1h.5Z" transform="rotate(18 3.157 -.5)"/>
      <use xlink:href="#a" width="1" height="1" transform="scale(-1 1)"/>
    </g>
    <use xlink:href="#b" width="1" height="1" transform="rotate(72)"/>
    <use xlink:href="#b" width="1" height="1" transform="rotate(-72)"/>
    <use xlink:href="#b" width="1" height="1" transform="rotate(144)"/>
    <use xlink:href="#b" width="1" height="1" transform="rotate(-144)"/>
  </g>
  <path id="c" fill="#000" d="M0 0v1h.5Z" transform="rotate(18 3.157 -.5)"/>
  <use xlink:href="#c" width="1" height="1" transform="scale(-1 1)"/>
</svg>
```

## prints {"mode":"minify","collapseWhitespace":true,"shortenSvgPathData":true,"sortAttributes":true}: code

```
<svg viewBox="-29.947 60.987 69.975 102.505" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink"><g transform="translate(-59 64)"><g id="b"><path transform="rotate(18 3.157 -.5)" id="a" d="M0 0v1h.5z" fill="#000"/><use transform="scale(-1 1)" height="1" width="1" xlink:href="#a"/></g><use transform="rotate(72)" height="1" width="1" xlink:href="#b"/><use transform="rotate(-72)" height="1" width="1" xlink:href="#b"/><use transform="rotate(144)" height="1" width="1" xlink:href="#b"/><use transform="rotate(-144)" height="1" width="1" xlink:href="#b"/></g><path transform="rotate(18 3.157 -.5)" id="c" d="M0 0v1h.5z" fill="#000"/><use transform="scale(-1 1)" height="1" width="1" xlink:href="#c"/></svg>
```

## prints {"mode":"copy"}: code

```
<svg xmlns="http://www.w3.org/2000/svg"
  xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="-29.947 60.987 69.975 102.505">
  <g transform="translate(-59 64)">
    <g id="b">
      <path id="a" fill="#000" d="M0 0v1h.5Z" transform="rotate(18 3.157 -.5)"/>
      <use xlink:href="#a" width="1" height="1" transform="scale(-1 1)"/>
    </g>
    <use xlink:href="#b" width="1" height="1" transform="rotate(72)"/>
    <use xlink:href="#b" width="1" height="1" transform="rotate(-72)"/>
    <use xlink:href="#b" width="1" height="1" transform="rotate(144)"/>
    <use xlink:href="#b" width="1" height="1" transform="rotate(-144)"/>
  </g>
  <path id="c" fill="#000" d="M0 0v1h.5Z" transform="rotate(18 3.157 -.5)"/>
  <use xlink:href="#c" width="1" height="1" transform="scale(-1 1)"/>
</svg>

```
