## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" open[0,40|1,4] text[40,41] attr[44,53|55,101|54,55|101,102]" open[41,104|42,43|102,103]/ text[104,105] attr[108,117|119,174|118,119|174,175]" open[105,177|106,107|175,176]/ text[177,178] attr[181,190|192,230|191,192|230,231]" open[178,233|179,180|231,232]/ text[233,234] attr[237,246|248,284|247,248|284,285]" open[234,287|235,236|285,286]/ text[287,288] attr[291,300|302,321|301,302|321,322]" open[288,324|289,290|322,323]/ text[324,325] attr[328,337|339,358|338,339|358,359]" open[325,361|326,327|359,360]/ text[361,362] attr[365,374|376,395|375,376|395,396]" open[362,398|363,364|396,397]/ text[398,399] attr[402,411|413,497|412,413|497,498]" open[399,500|400,401|498,499]/ text[500,501] attr[504,513|515,534|514,515|534,535]" open[501,537|502,503|535,536]/ text[537,538] attr[541,550|552,573|551,552|573,574]" open[538,576|539,540|574,575]/ text[576,577] attr[580,589|591,616|590,591|616,617]" open[577,619|578,579|617,618]/ text[619,620] attr[623,632|634,644|633,634|644,645]" open[620,647|621,622|645,646]/ text[647,648] attr[651,660|662,685|661,662|685,686]" open[648,688|649,650|686,687]/ text[688,689] attr[692,701|703,730|702,703|730,731]" open[689,733|690,691|731,732]/ text[733,734] attr[737,746|748,767|747,748|767,768]" open[734,770|735,736|768,769]/ text[770,771] attr[774,783|785,804|784,785|804,805]" open[771,807|772,773|805,806]/ text[807,808] close[808,814|810,813] text[814,815] end=815
```

## parses: tree

```
Document[0,815]
  childNodes: Element[0,814] name="svg" name[1,4] content[40,808] startTag[0,40] endTag[808,814]
    attributes: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    childNodes[0]: Text[40,41] value="\n"
    childNodes[1]: Element[41,104] name="g" selfClosing name[42,43] content[104,104] startTag[41,104]
      attributes: Attribute[44,102] name="transform" value="matrix(0.707 -0.707 0.707 0.707 255.03 111.21)" name[44,53] value[55,101]
    childNodes[2]: Text[104,105] value="\n"
    childNodes[3]: Element[105,177] name="g" selfClosing name[106,107] content[177,177] startTag[105,177]
      attributes: Attribute[108,175] name="transform" value="matrix(0.707 -0.707 0.707 0.707 255.03 111.21) scale(2)" name[108,117] value[119,174]
    childNodes[4]: Text[177,178] value="\n"
    childNodes[5]: Element[178,233] name="g" selfClosing name[179,180] content[233,233] startTag[178,233]
      attributes: Attribute[181,231] name="transform" value="matrix(0.707 -0.707 -0.707 -0.707 0 0)" name[181,190] value[192,230]
    childNodes[6]: Text[233,234] value="\n"
    childNodes[7]: Element[234,287] name="g" selfClosing name[235,236] content[287,287] startTag[234,287]
      attributes: Attribute[237,285] name="transform" value="matrix(.647 -.647 -.6443 -.6443 0 0)" name[237,246] value[248,284]
    childNodes[8]: Text[287,288] value="\n"
    childNodes[9]: Element[288,324] name="g" selfClosing name[289,290] content[324,324] startTag[288,324]
      attributes: Attribute[291,322] name="transform" value="matrix(1 0 1 1 0 0)" name[291,300] value[302,321]
    childNodes[10]: Text[324,325] value="\n"
    childNodes[11]: Element[325,361] name="g" selfClosing name[326,327] content[361,361] startTag[325,361]
      attributes: Attribute[328,359] name="transform" value="matrix(1 1 0 1 0 0)" name[328,337] value[339,358]
    childNodes[12]: Text[361,362] value="\n"
    childNodes[13]: Element[362,398] name="g" selfClosing name[363,364] content[398,398] startTag[362,398]
      attributes: Attribute[365,396] name="transform" value="matrix(0 1-1 0 0 0)" name[365,374] value[376,395]
    childNodes[14]: Text[398,399] value="\n"
    childNodes[15]: Element[399,500] name="g" selfClosing name[400,401] content[500,500] startTag[399,500]
      attributes: Attribute[402,498] name="transform" value="matrix(1.25,0,0,-1.25,0,56.26) matrix(0.1325312,0,0,-0.1325312,-31.207631,89.011662)" name[402,411] value[413,497]
    childNodes[16]: Text[500,501] value="\n"
    childNodes[17]: Element[501,537] name="g" selfClosing name[502,503] content[537,537] startTag[501,537]
      attributes: Attribute[504,535] name="transform" value="matrix(1 2 3 4 5 6)" name[504,513] value[515,534]
    childNodes[18]: Text[537,538] value="\n"
    childNodes[19]: Element[538,576] name="g" selfClosing name[539,540] content[576,576] startTag[538,576]
      attributes: Attribute[541,574] name="transform" value="scale(2 1) rotate(15)" name[541,550] value[552,573]
    childNodes[20]: Text[576,577] value="\n"
    childNodes[21]: Element[577,619] name="g" selfClosing name[578,579] content[619,619] startTag[577,619]
      attributes: Attribute[580,617] name="transform" value="matrix(1e20 0 0 1e20 0 0)" name[580,589] value[591,616]
    childNodes[22]: Text[619,620] value="\n"
    childNodes[23]: Element[620,647] name="g" selfClosing name[621,622] content[647,647] startTag[620,647]
      attributes: Attribute[623,645] name="transform" value="rotate(30)" name[623,632] value[634,644]
    childNodes[24]: Text[647,648] value="\n"
    childNodes[25]: Element[648,688] name="g" selfClosing name[649,650] content[688,688] startTag[648,688]
      attributes: Attribute[651,686] name="transform" value="translate(5) rotate(30)" name[651,660] value[662,685]
    childNodes[26]: Text[688,689] value="\n"
    childNodes[27]: Element[689,733] name="g" selfClosing name[690,691] content[733,733] startTag[689,733]
      attributes: Attribute[692,731] name="transform" value="translate(1e400) rotate(30)" name[692,701] value[703,730]
    childNodes[28]: Text[733,734] value="\n"
    childNodes[29]: Element[734,770] name="g" selfClosing name[735,736] content[770,770] startTag[734,770]
      attributes: Attribute[737,768] name="transform" value="matrix(2 0 0 3 5 0)" name[737,746] value[748,767]
    childNodes[30]: Text[770,771] value="\n"
    childNodes[31]: Element[771,807] name="g" selfClosing name[772,773] content[807,807] startTag[771,807]
      attributes: Attribute[774,805] name="transform" value="scale(2) scale(3 1)" name[774,783] value[785,804]
    childNodes[32]: Text[807,808] value="\n"
```

## prints {"mode":"beautify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
<g transform="matrix(0.707 -0.707 0.707 0.707 255.03 111.21)"/>
<g transform="matrix(0.707 -0.707 0.707 0.707 255.03 111.21) scale(2)"/>
<g transform="matrix(0.707 -0.707 -0.707 -0.707 0 0)"/>
<g transform="matrix(.647 -.647 -.6443 -.6443 0 0)"/>
<g transform="matrix(1 0 1 1 0 0)"/>
<g transform="matrix(1 1 0 1 0 0)"/>
<g transform="matrix(0 1-1 0 0 0)"/>
<g
  transform="matrix(1.25,0,0,-1.25,0,56.26) matrix(0.1325312,0,0,-0.1325312,-31.207631,89.011662)"
/>
<g transform="matrix(1 2 3 4 5 6)"/>
<g transform="scale(2 1) rotate(15)"/>
<g transform="matrix(1e20 0 0 1e20 0 0)"/>
<g transform="rotate(30)"/>
<g transform="translate(5) rotate(30)"/>
<g transform="translate(1e400) rotate(30)"/>
<g transform="matrix(2 0 0 3 5 0)"/>
<g transform="scale(2) scale(3 1)"/>
</svg>
```

## prints {"mode":"minify","shortenSvgNumbers":true,"convertSvgTransforms":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
<g transform="rotate(-45 261.757 -252.243)"/>
<g transform="rotate(-45 261.757 -252.243)scale(2)"/>
<g transform="rotate(-45)scale(1 -1)"/>
<g transform="rotate(-45)scale(.915 -.9112)"/>
<g transform="skewX(45)"/>
<g transform="skewY(45)"/>
<g transform="rotate(90)"/>
<g transform="translate(-39.01 -55.005)scale(.16566)"/>
<g transform="matrix(1 2 3 4 5 6)"/>
<g transform="scale(2 1) rotate(15)"/>
<g transform="scale(1e20)"/>
<g transform="rotate(30)"/>
<g transform="rotate(30 2.5 9.33)"/>
<g transform="translate(1e400) rotate(30)"/>
<g transform="matrix(2 0 0 3 5 0)"/>
<g transform="scale(6 2)"/>
</svg>
```

## prints {"mode":"minify","shortenSvgNumbers":true,"convertSvgTransforms":true,"svgPrecision":1}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
<g transform="rotate(-45 261.7 -252.2)"/>
<g transform="rotate(-45 261.7 -252.2)scale(2)"/>
<g transform="rotate(-45)scale(1 -1)"/>
<g transform="rotate(-45)scale(.915 -.911)"/>
<g transform="skewX(45)"/>
<g transform="skewY(45)"/>
<g transform="rotate(90)"/>
<g transform="matrix(.166 0 0 .166 -39 -55)"/>
<g transform="matrix(1 2 3 4 5 6)"/>
<g transform="scale(2 1) rotate(15)"/>
<g transform="matrix(1e20 0 0 1e20 0 0)"/>
<g transform="rotate(30)"/>
<g transform="rotate(30 2.5 9.3)"/>
<g transform="translate(1e400) rotate(30)"/>
<g transform="matrix(2 0 0 3 5 0)"/>
<g transform="scale(6 2)"/>
</svg>
```

## prints {"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
<g transform="matrix(0.707 -0.707 0.707 0.707 255.03 111.21)"/>
<g transform="matrix(0.707 -0.707 0.707 0.707 255.03 111.21) scale(2)"/>
<g transform="matrix(0.707 -0.707 -0.707 -0.707 0 0)"/>
<g transform="matrix(.647 -.647 -.6443 -.6443 0 0)"/>
<g transform="matrix(1 0 1 1 0 0)"/>
<g transform="matrix(1 1 0 1 0 0)"/>
<g transform="matrix(0 1-1 0 0 0)"/>
<g transform="matrix(1.25,0,0,-1.25,0,56.26) matrix(0.1325312,0,0,-0.1325312,-31.207631,89.011662)"/>
<g transform="matrix(1 2 3 4 5 6)"/>
<g transform="scale(2 1) rotate(15)"/>
<g transform="matrix(1e20 0 0 1e20 0 0)"/>
<g transform="rotate(30)"/>
<g transform="translate(5) rotate(30)"/>
<g transform="translate(1e400) rotate(30)"/>
<g transform="matrix(2 0 0 3 5 0)"/>
<g transform="scale(2) scale(3 1)"/>
</svg>
```

## prints {"mode":"copy"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
<g transform="matrix(0.707 -0.707 0.707 0.707 255.03 111.21)"/>
<g transform="matrix(0.707 -0.707 0.707 0.707 255.03 111.21) scale(2)"/>
<g transform="matrix(0.707 -0.707 -0.707 -0.707 0 0)"/>
<g transform="matrix(.647 -.647 -.6443 -.6443 0 0)"/>
<g transform="matrix(1 0 1 1 0 0)"/>
<g transform="matrix(1 1 0 1 0 0)"/>
<g transform="matrix(0 1-1 0 0 0)"/>
<g transform="matrix(1.25,0,0,-1.25,0,56.26) matrix(0.1325312,0,0,-0.1325312,-31.207631,89.011662)"/>
<g transform="matrix(1 2 3 4 5 6)"/>
<g transform="scale(2 1) rotate(15)"/>
<g transform="matrix(1e20 0 0 1e20 0 0)"/>
<g transform="rotate(30)"/>
<g transform="translate(5) rotate(30)"/>
<g transform="translate(1e400) rotate(30)"/>
<g transform="matrix(2 0 0 3 5 0)"/>
<g transform="scale(2) scale(3 1)"/>
</svg>

```
