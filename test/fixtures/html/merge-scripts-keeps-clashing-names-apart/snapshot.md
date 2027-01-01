## tokenizes: tokens

```
doctype[0,15|10,14|-1,-1|-1,-1] text[15,16] open[16,19|17,18] text[19,29] close[29,33|31,32] text[33,34] open[34,42|35,41] text[42,49] close[49,58|51,57] text[58,59] open[59,67|60,66] text[67,74] close[74,83|76,82] text[83,84] open[84,87|85,86] text[87,109] close[109,113|111,112] text[113,114] open[114,122|115,121] text[122,129] close[129,138|131,137] text[138,139] open[139,147|140,146] text[147,154] close[154,163|156,162] text[163,164] open[164,167|165,166] text[167,196] close[196,200|198,199] text[200,201] open[201,209|202,208] text[209,216] close[216,225|218,224] text[225,226] open[226,234|227,233] text[234,248] close[248,257|250,256] text[257,258] open[258,261|259,260] text[261,268] close[268,272|270,271] text[272,273] open[273,281|274,280] text[281,290] close[290,299|292,298] text[299,300] open[300,308|301,307] text[308,322] close[322,331|324,330] text[331,332] open[332,335|333,334] text[335,364] close[364,368|366,367] text[368,369] open[369,377|370,376] text[377,388] close[388,397|390,396] text[397,398] open[398,406|399,405] text[406,443] close[443,452|445,451] text[452,453] open[453,456|454,455] text[456,478] close[478,482|480,481] text[482,483] open[483,491|484,490] text[491,506] close[506,515|508,514] text[515,516] open[516,524|517,523] text[524,543] close[543,552|545,551] text[552,553] open[553,556|554,555] text[556,569] close[569,573|571,572] text[573,574] open[574,582|575,581] text[582,587] close[587,596|589,595] text[596,597] open[597,605|598,604] text[605,610] close[610,619|612,618] text[619,620] open[620,628|621,627] text[628,633] close[633,642|635,641] text[642,643] end=643
```

## parses: tree

```
Document[0,643]
  childNodes[0]: Doctype[0,15] name="html"
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[16,33] name="p" name[17,18] content[19,29] startTag[16,19] endTag[29,33]
        childNodes: Text[19,29] value="Redeclared"
      childNodes[1]: Text[33,34] value="\n"
      childNodes[2]: Element[34,58] name="script" name[35,41] content[42,49] startTag[34,42] endTag[49,58]
        childNodes: Text[42,49] value="let a=1"
      childNodes[3]: Text[58,59] value="\n"
      childNodes[4]: Element[59,83] name="script" name[60,66] content[67,74] startTag[59,67] endTag[74,83]
        childNodes: Text[67,74] value="let a=2"
      childNodes[5]: Text[83,84] value="\n"
      childNodes[6]: Element[84,113] name="p" name[85,86] content[87,109] startTag[84,87] endTag[109,113]
        childNodes: Text[87,109] value="A var a let redeclares"
      childNodes[7]: Text[113,114] value="\n"
      childNodes[8]: Element[114,138] name="script" name[115,121] content[122,129] startTag[114,122] endTag[129,138]
        childNodes: Text[122,129] value="var a=1"
      childNodes[9]: Text[138,139] value="\n"
      childNodes[10]: Element[139,163] name="script" name[140,146] content[147,154] startTag[139,147] endTag[154,163]
        childNodes: Text[147,154] value="let a=2"
      childNodes[11]: Text[163,164] value="\n"
      childNodes[12]: Element[164,200] name="p" name[165,166] content[167,196] startTag[164,167] endTag[196,200]
        childNodes: Text[167,196] value="A let a nested var redeclares"
      childNodes[13]: Text[200,201] value="\n"
      childNodes[14]: Element[201,225] name="script" name[202,208] content[209,216] startTag[201,209] endTag[216,225]
        childNodes: Text[209,216] value="let a=1"
      childNodes[15]: Text[225,226] value="\n"
      childNodes[16]: Element[226,257] name="script" name[227,233] content[234,248] startTag[226,234] endTag[248,257]
        childNodes: Text[234,248] value="if(1){var a=2}"
      childNodes[17]: Text[257,258] value="\n"
      childNodes[18]: Element[258,272] name="p" name[259,260] content[261,268] startTag[258,261] endTag[268,272]
        childNodes: Text[261,268] value="A class"
      childNodes[19]: Text[272,273] value="\n"
      childNodes[20]: Element[273,299] name="script" name[274,280] content[281,290] startTag[273,281] endTag[290,299]
        childNodes: Text[281,290] value="class A{}"
      childNodes[21]: Text[299,300] value="\n"
      childNodes[22]: Element[300,331] name="script" name[301,307] content[308,322] startTag[300,308] endTag[322,331]
        childNodes: Text[308,322] value="function A(){}"
      childNodes[23]: Text[331,332] value="\n"
      childNodes[24]: Element[332,368] name="p" name[333,334] content[335,364] startTag[332,335] endTag[364,368]
        childNodes: Text[335,364] value="A read before the declaration"
      childNodes[25]: Text[368,369] value="\n"
      childNodes[26]: Element[369,397] name="script" name[370,376] content[377,388] startTag[369,377] endTag[388,397]
        childNodes: Text[377,388] value="f(typeof a)"
      childNodes[27]: Text[397,398] value="\n"
      childNodes[28]: Element[398,452] name="script" name[399,405] content[406,443] startTag[398,406] endTag[443,452]
        childNodes: Text[406,443] value="var c;function d(){}const {b,k:[a]}=o"
      childNodes[29]: Text[452,453] value="\n"
      childNodes[30]: Element[453,482] name="p" name[454,455] content[456,478] startTag[453,456] endTag[478,482]
        childNodes: Text[456,478] value="Names that do not meet"
      childNodes[31]: Text[482,483] value="\n"
      childNodes[32]: Element[483,515] name="script" name[484,490] content[491,506] startTag[483,491] endTag[506,515]
        childNodes: Text[491,506] value="let a=1;{let b}"
      childNodes[33]: Text[515,516] value="\n"
      childNodes[34]: Element[516,552] name="script" name[517,523] content[524,543] startTag[516,524] endTag[543,552]
        childNodes: Text[524,543] value="f(a);{let a}let b,c"
      childNodes[35]: Text[552,553] value="\n"
      childNodes[36]: Element[553,573] name="p" name[554,555] content[556,569] startTag[553,556] endTag[569,573]
        childNodes: Text[556,569] value="Three of them"
      childNodes[37]: Text[573,574] value="\n"
      childNodes[38]: Element[574,596] name="script" name[575,581] content[582,587] startTag[574,582] endTag[587,596]
        childNodes: Text[582,587] value="let a"
      childNodes[39]: Text[596,597] value="\n"
      childNodes[40]: Element[597,619] name="script" name[598,604] content[605,610] startTag[597,605] endTag[610,619]
        childNodes: Text[605,610] value="let b"
      childNodes[41]: Text[619,620] value="\n"
      childNodes[42]: Element[620,642] name="script" name[621,627] content[628,633] startTag[620,628] endTag[633,642]
        childNodes: Text[628,633] value="let a"
      childNodes[43]: Text[642,643] value="\n"
```

## prints {"mode":"beautify"}: code

```
<!doctype html>
<p>Redeclared</p>
<script>let a=1</script>
<script>let a=2</script>
<p>A var a let redeclares</p>
<script>var a=1</script>
<script>let a=2</script>
<p>A let a nested var redeclares</p>
<script>let a=1</script>
<script>if(1){var a=2}</script>
<p>A class</p>
<script>class A{}</script>
<script>function A(){}</script>
<p>A read before the declaration</p>
<script>f(typeof a)</script>
<script>var c;function d(){}const {b,k:[a]}=o</script>
<p>Names that do not meet</p>
<script>let a=1;{let b}</script>
<script>f(a);{let a}let b,c</script>
<p>Three of them</p>
<script>let a</script>
<script>let b</script>
<script>let a</script>

```

## prints {"mode":"minify"}: code

```
<!doctype html><p>Redeclared</p>
<script>let a=1</script>
<script>let a=2</script>
<p>A var a let redeclares</p>
<script>var a=1</script>
<script>let a=2</script>
<p>A let a nested var redeclares</p>
<script>let a=1</script>
<script>if(1){var a=2}</script>
<p>A class</p>
<script>class A{}</script>
<script>function A(){}</script>
<p>A read before the declaration</p>
<script>f(typeof a)</script>
<script>var c;function d(){}const {b,k:[a]}=o</script>
<p>Names that do not meet</p>
<script>let a=1;{let b}</script>
<script>f(a);{let a}let b,c</script>
<p>Three of them</p>
<script>let a</script>
<script>let b</script>
<script>let a</script>

```

## prints {"mode":"minify","mergeScripts":true}: code

```
<!doctype html><p>Redeclared</p>
<script>let a=1</script>
<script>let a=2</script>
<p>A var a let redeclares</p>
<script>var a=1</script>
<script>let a=2</script>
<p>A let a nested var redeclares</p>
<script>let a=1</script>
<script>if(1){var a=2}</script>
<p>A class</p>
<script>class A{}</script>
<script>function A(){}</script>
<p>A read before the declaration</p>
<script>f(typeof a)</script>
<script>var c;function d(){}const {b,k:[a]}=o</script>
<p>Names that do not meet</p>
<script>let a=1;{let b}
;f(a);{let a}let b,c</script>

<p>Three of them</p>
<script>let a
;let b</script>

<script>let a</script>

```
