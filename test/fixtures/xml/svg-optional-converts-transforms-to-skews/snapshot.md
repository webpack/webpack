## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" open[0,40|1,4] text[40,41] attr[44,53|55,78|54,55|78,79]" open[41,81|42,43|79,80]/ text[81,82] attr[85,94|96,119|95,96|119,120]" open[82,122|83,84|120,121]/ text[122,123] attr[126,135|137,160|136,137|160,161]" open[123,163|124,125|161,162]/ text[163,164] attr[167,176|178,207|177,178|207,208]" open[164,210|165,166|208,209]/ text[210,211] attr[214,223|225,278|224,225|278,279]" open[211,281|212,213|279,280]/ text[281,282] attr[285,294|296,319|295,296|319,320]" open[282,322|283,284|320,321]/ text[322,323] attr[326,335|337,356|336,337|356,357]" open[323,359|324,325|357,358]/ text[359,360] attr[363,372|374,410|373,374|410,411]" open[360,413|361,362|411,412]/ text[413,414] attr[417,426|428,459|427,428|459,460]" open[414,462|415,416|460,461]/ text[462,463] attr[466,475|477,513|476,477|513,514]" open[463,516|464,465|514,515]/ text[516,517] attr[520,529|531,551|530,531|551,552]" open[517,554|518,519|552,553]/ text[554,555] close[555,561|557,560] text[561,562] end=562
```

## parses: tree

```
Document[0,562]
  childNodes: Element[0,561] name="svg" name[1,4] content[40,555] startTag[0,40] endTag[555,561]
    attributes: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    childNodes[0]: Text[40,41] value="\n"
    childNodes[1]: Element[41,81] name="g" selfClosing name[42,43] content[81,81] startTag[41,81]
      attributes: Attribute[44,79] name="transform" value="matrix(1 0 0.466 1 0 0)" name[44,53] value[55,78]
    childNodes[2]: Text[81,82] value="\n"
    childNodes[3]: Element[82,122] name="g" selfClosing name[83,84] content[122,122] startTag[82,122]
      attributes: Attribute[85,120] name="transform" value="matrix(1 0.466 0 1 0 0)" name[85,94] value[96,119]
    childNodes[4]: Text[122,123] value="\n"
    childNodes[5]: Element[123,163] name="g" selfClosing name[124,125] content[163,163] startTag[123,163]
      attributes: Attribute[126,161] name="transform" value="matrix(2 0 0.932 2 0 0)" name[126,135] value[137,160]
    childNodes[6]: Text[163,164] value="\n"
    childNodes[7]: Element[164,210] name="g" selfClosing name[165,166] content[210,210] startTag[164,210]
      attributes: Attribute[167,208] name="transform" value="matrix(.707-.707.707.707 0 0)" name[167,176] value[178,207]
    childNodes[8]: Text[210,211] value="\n"
    childNodes[9]: Element[211,281] name="g" selfClosing name[212,213] content[281,281] startTag[211,281]
      attributes: Attribute[214,279] name="transform" value="matrix(.70710678 -.70710678 .70710678 .70710678 10 0)" name[214,223] value[225,278]
    childNodes[10]: Text[281,282] value="\n"
    childNodes[11]: Element[282,322] name="g" selfClosing name[283,284] content[322,322] startTag[282,322]
      attributes: Attribute[285,320] name="transform" value="matrix(-1 0 0 -1 20 10)" name[285,294] value[296,319]
    childNodes[12]: Text[322,323] value="\n"
    childNodes[13]: Element[323,359] name="g" selfClosing name[324,325] content[359,359] startTag[323,359]
      attributes: Attribute[326,357] name="transform" value="matrix(1 0 0 1 0 0)" name[326,335] value[337,356]
    childNodes[14]: Text[359,360] value="\n"
    childNodes[15]: Element[360,413] name="g" selfClosing name[361,362] content[413,413] startTag[360,413]
      attributes: Attribute[363,411] name="transform" value="matrix(.647 -.647 -.6443 -.6443 0 0)" name[363,372] value[374,410]
    childNodes[16]: Text[413,414] value="\n"
    childNodes[17]: Element[414,462] name="g" selfClosing name[415,416] content[462,462] startTag[414,462]
      attributes: Attribute[417,460] name="transform" value="rotate(30) skewX(10) scale(2 3)" name[417,426] value[428,459]
    childNodes[18]: Text[462,463] value="\n"
    childNodes[19]: Element[463,516] name="g" selfClosing name[464,465] content[516,516] startTag[463,516]
      attributes: Attribute[466,514] name="transform" value="translate(1 2) rotate(-30) skewY(20)" name[466,475] value[477,513]
    childNodes[20]: Text[516,517] value="\n"
    childNodes[21]: Element[517,554] name="g" selfClosing name[518,519] content[554,554] startTag[517,554]
      attributes: Attribute[520,552] name="transform" value="matrix(1 0 .1 1 0 0)" name[520,529] value[531,551]
    childNodes[22]: Text[554,555] value="\n"
```

## prints {"mode":"beautify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
<g transform="matrix(1 0 0.466 1 0 0)"/>
<g transform="matrix(1 0.466 0 1 0 0)"/>
<g transform="matrix(2 0 0.932 2 0 0)"/>
<g transform="matrix(.707-.707.707.707 0 0)"/>
<g transform="matrix(.70710678 -.70710678 .70710678 .70710678 10 0)"/>
<g transform="matrix(-1 0 0 -1 20 10)"/>
<g transform="matrix(1 0 0 1 0 0)"/>
<g transform="matrix(.647 -.647 -.6443 -.6443 0 0)"/>
<g transform="rotate(30) skewX(10) scale(2 3)"/>
<g transform="translate(1 2) rotate(-30) skewY(20)"/>
<g transform="matrix(1 0 .1 1 0 0)"/>
</svg>
```

## prints {"mode":"minify","shortenSvgNumbers":true,"convertSvgTransforms":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
<g transform="skewX(25)"/>
<g transform="skewY(25)"/>
<g transform="skewX(24.99)scale(2)"/>
<g transform="rotate(-45)"/>
<g transform="rotate(-45 5 -12.071)"/>
<g transform="rotate(180 10 5)"/>
<g transform="scale(1)"/>
<g transform="rotate(-45)scale(.915 -.9112)"/>
<g transform="rotate(30)skewX(10)scale(2 3)"/>
<g transform="rotate(-30 4.232 -.866)skewY(20)"/>
<g transform="skewX(5.7)"/>
</svg>
```

## prints {"mode":"minify","shortenSvgNumbers":true,"convertSvgTransforms":true,"svgPrecision":1}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
<g transform="skewX(25)"/>
<g transform="skewY(25)"/>
<g transform="matrix(2 0 .932 2 0 0)"/>
<g transform="rotate(-45)"/>
<g transform="rotate(-45 5 -12.1)"/>
<g transform="rotate(180 10 5)"/>
<g transform="scale(1)"/>
<g transform="rotate(-45)scale(.915 -.911)"/>
<g transform="rotate(30)skewX(10)scale(2 3)"/>
<g transform="rotate(-30 4.2 -.9)skewY(20)"/>
<g transform="skewX(6)"/>
</svg>
```

## prints {"mode":"copy"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
<g transform="matrix(1 0 0.466 1 0 0)"/>
<g transform="matrix(1 0.466 0 1 0 0)"/>
<g transform="matrix(2 0 0.932 2 0 0)"/>
<g transform="matrix(.707-.707.707.707 0 0)"/>
<g transform="matrix(.70710678 -.70710678 .70710678 .70710678 10 0)"/>
<g transform="matrix(-1 0 0 -1 20 10)"/>
<g transform="matrix(1 0 0 1 0 0)"/>
<g transform="matrix(.647 -.647 -.6443 -.6443 0 0)"/>
<g transform="rotate(30) skewX(10) scale(2 3)"/>
<g transform="translate(1 2) rotate(-30) skewY(20)"/>
<g transform="matrix(1 0 .1 1 0 0)"/>
</svg>

```
