## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" attr[40,47|49,62|48,49|62,63]" open[0,64|1,4] text[64,69] open[69,76|70,75] text[76,121] close[121,129|123,128] text[129,134] attr[150,152|154,162|153,154|162,163]" open[134,164|135,149] text[164,173] attr[179,185|187,188|186,187|188,189]" attr[190,200|202,209|201,202|209,210]" open[173,212|174,178|210,211]/ text[212,221] attr[227,233|235,236|234,235|236,237]" attr[238,248|250,257|249,250|257,258]" open[221,260|222,226|258,259]/ text[260,265] close[265,282|267,281] text[282,287] attr[293,299|301,315|300,301|315,316]" attr[317,329|331,333|330,331|333,334]" attr[335,336|338,360|337,338|360,361]" open[287,363|288,292|361,362]/ text[363,368] attr[374,380|382,396|381,382|396,397]" attr[398,410|412,414|411,412|414,415]" attr[416,417|419,445|418,419|445,446]" open[368,448|369,373|446,447]/ text[448,453] attr[459,464|466,487|465,466|487,488]" attr[489,501|503,505|502,503|505,506]" attr[507,508|510,534|509,510|534,535]" open[453,537|454,458|535,536]/ text[537,542] attr[548,553|555,576|554,555|576,577]" attr[578,590|592,594|591,592|594,595]" attr[596,597|599,627|598,599|627,628]" open[542,630|543,547|628,629]/ text[630,635] attr[641,646|648,650|647,648|650,651]" attr[652,664|666,668|665,666|668,669]" attr[670,671|673,697|672,673|697,698]" open[635,700|636,640|698,699]/ text[700,705] attr[711,716|718,720|717,718|720,721]" attr[722,734|736,738|735,736|738,739]" attr[740,741|743,771|742,743|771,772]" open[705,774|706,710|772,773]/ text[774,775] close[775,781|777,780] text[781,782] end=782
```

## parses: tree

```
Document[0,782]
  childNodes: Element[0,781] name="svg" name[1,4] content[64,775] startTag[0,64] endTag[775,781]
    attributes[0]: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    attributes[1]: Attribute[40,63] name="viewBox" value="-5 -5 300 300" name[40,47] value[49,62]
    childNodes[0]: Text[64,69] value="\n    "
    childNodes[1]: Element[69,129] name="style" name[70,75] content[76,121] startTag[69,76] endTag[121,129]
      childNodes: Text[76,121] value="\n        path.lg{stroke:url(#gradient);}\n    "
    childNodes[2]: Text[129,134] value="\n    "
    childNodes[3]: Element[134,282] name="linearGradient" name[135,149] content[164,265] startTag[134,164] endTag[265,282]
      attributes: Attribute[150,163] name="id" value="gradient" name[150,152] value[154,162]
      childNodes[0]: Text[164,173] value="\n        "
      childNodes[1]: Element[173,212] name="stop" selfClosing name[174,178] content[212,212] startTag[173,212]
        attributes[0]: Attribute[179,189] name="offset" value="0" name[179,185] value[187,188]
        attributes[1]: Attribute[190,210] name="stop-color" value="#ff0000" name[190,200] value[202,209]
      childNodes[2]: Text[212,221] value="\n        "
      childNodes[3]: Element[221,260] name="stop" selfClosing name[222,226] content[260,260] startTag[221,260]
        attributes[0]: Attribute[227,237] name="offset" value="1" name[227,233] value[235,236]
        attributes[1]: Attribute[238,258] name="stop-color" value="#0000ff" name[238,248] value[250,257]
      childNodes[4]: Text[260,265] value="\n    "
    childNodes[4]: Text[282,287] value="\n    "
    childNodes[5]: Element[287,363] name="path" selfClosing name[288,292] content[363,363] startTag[287,363]
      attributes[0]: Attribute[293,316] name="stroke" value="url(#gradient)" name[293,299] value[301,315]
      attributes[1]: Attribute[317,334] name="stroke-width" value="10" name[317,329] value[331,333]
      attributes[2]: Attribute[335,361] name="d" value="M 0 0 H 100 V 80 H 0 z" name[335,336] value[338,360]
    childNodes[6]: Text[363,368] value="\n    "
    childNodes[7]: Element[368,448] name="path" selfClosing name[369,373] content[448,448] startTag[368,448]
      attributes[0]: Attribute[374,397] name="stroke" value="url(#gradient)" name[374,380] value[382,396]
      attributes[1]: Attribute[398,415] name="stroke-width" value="10" name[398,410] value[412,414]
      attributes[2]: Attribute[416,446] name="d" value="M 200 0 H 300 V 80 H 200 z" name[416,417] value[419,445]
    childNodes[8]: Text[448,453] value="\n    "
    childNodes[9]: Element[453,537] name="path" selfClosing name[454,458] content[537,537] startTag[453,537]
      attributes[0]: Attribute[459,488] name="style" value="stroke:url(#gradient)" name[459,464] value[466,487]
      attributes[1]: Attribute[489,506] name="stroke-width" value="10" name[489,501] value[503,505]
      attributes[2]: Attribute[507,535] name="d" value="M 0 100 h 100 v 80 H 0 z" name[507,508] value[510,534]
    childNodes[10]: Text[537,542] value="\n    "
    childNodes[11]: Element[542,630] name="path" selfClosing name[543,547] content[630,630] startTag[542,630]
      attributes[0]: Attribute[548,577] name="style" value="stroke:url(#gradient)" name[548,553] value[555,576]
      attributes[1]: Attribute[578,595] name="stroke-width" value="10" name[578,590] value[592,594]
      attributes[2]: Attribute[596,628] name="d" value="M 200 100 H 300 v 80 H 200 z" name[596,597] value[599,627]
    childNodes[12]: Text[630,635] value="\n    "
    childNodes[13]: Element[635,700] name="path" selfClosing name[636,640] content[700,700] startTag[635,700]
      attributes[0]: Attribute[641,651] name="class" value="lg" name[641,646] value[648,650]
      attributes[1]: Attribute[652,669] name="stroke-width" value="10" name[652,664] value[666,668]
      attributes[2]: Attribute[670,698] name="d" value="M 0 200 h 100 v 80 H 0 z" name[670,671] value[673,697]
    childNodes[14]: Text[700,705] value="\n    "
    childNodes[15]: Element[705,774] name="path" selfClosing name[706,710] content[774,774] startTag[705,774]
      attributes[0]: Attribute[711,721] name="class" value="lg" name[711,716] value[718,720]
      attributes[1]: Attribute[722,739] name="stroke-width" value="10" name[722,734] value[736,738]
      attributes[2]: Attribute[740,772] name="d" value="M 200 200 H 300 v 80 H 200 z" name[740,741] value[743,771]
    childNodes[16]: Text[774,775] value="\n"
```

## prints {"mode":"beautify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" viewBox="-5 -5 300 300">
    <style>
        path.lg{stroke:url(#gradient);}
    </style>
    <linearGradient id="gradient">
        <stop offset="0" stop-color="#ff0000"/>
        <stop offset="1" stop-color="#0000ff"/>
    </linearGradient>
    <path stroke="url(#gradient)" stroke-width="10" d="M 0 0 H 100 V 80 H 0 z"/>
    <path stroke="url(#gradient)" stroke-width="10" d="M 200 0 H 300 V 80 H 200 z"/>
    <path
  style="stroke:url(#gradient)" stroke-width="10" d="M 0 100 h 100 v 80 H 0 z"
/>
    <path
  style="stroke:url(#gradient)" stroke-width="10"
  d="M 200 100 H 300 v 80 H 200 z"
/>
    <path class="lg" stroke-width="10" d="M 0 200 h 100 v 80 H 0 z"/>
    <path class="lg" stroke-width="10" d="M 200 200 H 300 v 80 H 200 z"/>
</svg>
```

## prints {"mode":"minify","collapseWhitespace":true,"shortenSvgColors":true,"shortenSvgPathData":true,"sortAttributes":true,"renderEmbeddedSource":"builtin"}: code

```
<svg viewBox="-5 -5 300 300" xmlns="http://www.w3.org/2000/svg"><style>path.lg{stroke:url(#gradient)}</style><linearGradient id="gradient"><stop offset="0" stop-color="red"/><stop offset="1" stop-color="#00f"/></linearGradient><path d="M0 0h100v80H0z" stroke-width="10" stroke="url(#gradient)"/><path d="M200 0h100v80h-100z" stroke-width="10" stroke="url(#gradient)"/><path d="M0 100h100v80H0z" stroke-width="10" style="stroke:url(#gradient)"/><path d="M200 100h100v80h-100z" stroke-width="10" style="stroke:url(#gradient)"/><path d="M0 200h100v80H0z" stroke-width="10" class="lg"/><path d="M200 200h100v80h-100z" stroke-width="10" class="lg"/></svg>
```

## prints {"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" viewBox="-5 -5 300 300">
    <style>
        path.lg{stroke:url(#gradient);}
    </style>
    <linearGradient id="gradient">
        <stop offset="0" stop-color="#ff0000"/>
        <stop offset="1" stop-color="#0000ff"/>
    </linearGradient>
    <path stroke="url(#gradient)" stroke-width="10" d="M 0 0 H 100 V 80 H 0 z"/>
    <path stroke="url(#gradient)" stroke-width="10" d="M 200 0 H 300 V 80 H 200 z"/>
    <path style="stroke:url(#gradient)" stroke-width="10" d="M 0 100 h 100 v 80 H 0 z"/>
    <path style="stroke:url(#gradient)" stroke-width="10" d="M 200 100 H 300 v 80 H 200 z"/>
    <path class="lg" stroke-width="10" d="M 0 200 h 100 v 80 H 0 z"/>
    <path class="lg" stroke-width="10" d="M 200 200 H 300 v 80 H 200 z"/>
</svg>
```

## prints {"mode":"copy"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" viewBox="-5 -5 300 300">
    <style>
        path.lg{stroke:url(#gradient);}
    </style>
    <linearGradient id="gradient">
        <stop offset="0" stop-color="#ff0000"/>
        <stop offset="1" stop-color="#0000ff"/>
    </linearGradient>
    <path stroke="url(#gradient)" stroke-width="10" d="M 0 0 H 100 V 80 H 0 z"/>
    <path stroke="url(#gradient)" stroke-width="10" d="M 200 0 H 300 V 80 H 200 z"/>
    <path style="stroke:url(#gradient)" stroke-width="10" d="M 0 100 h 100 v 80 H 0 z"/>
    <path style="stroke:url(#gradient)" stroke-width="10" d="M 200 100 H 300 v 80 H 200 z"/>
    <path class="lg" stroke-width="10" d="M 0 200 h 100 v 80 H 0 z"/>
    <path class="lg" stroke-width="10" d="M 200 200 H 300 v 80 H 200 z"/>
</svg>

```
