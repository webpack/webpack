## tokenizes: tokens

```
attr[7,15|-1,-1] attr[16,21|23,26|22,23|26,27]" open[0,28|1,6] text[28,33] attr[41,44|46,73|45,46|73,74]" attr[87,91|93,103|92,93|103,104]" open[33,105|34,40] text[105,110] attr[118,121|123,149|122,123|149,150]" attr[163,167|169,178|168,169|178,179]" open[110,181|111,117] close[181,189|183,188] text[189,201] comment[201,215|205,212|201,205]<!-- text[215,216] attr[224,228|230,239|229,230|239,240]" open[216,241|217,223] attr[248,252|254,262|253,254|262,263]" attr[264,269|271,275|270,271|275,276]" open[241,278|242,247] attr[285,289|291,299|290,291|299,300]" attr[301,306|308,312|307,308|312,313]" open[278,315|279,284] close[315,324|317,323] text[324,327] open[327,333|328,332] attr[339,342|344,349|343,344|349,350]" open[333,352|334,337] attr[357,360|362,367|361,362|367,368]" open[352,370|353,356] close[370,377|372,376] text[377,379] end=379
```

## parses: tree

```
Document[0,379]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,189] name="video" name[1,6] content[28,181] startTag[0,28] endTag[181,189]
        attributes[0]: Attribute[7,15] name="controls" name[7,15]
        attributes[1]: Attribute[16,27] name="width" value="250" name[16,21] value[23,26]
        childNodes[0]: Text[28,33] value="\n    "
        childNodes[1]: Element[33,105] name="source" selfClosing name[34,40] content[105,105] startTag[33,105]
          attributes[0]: Attribute[41,74] name="src" value="/media/examples/flower.webm" name[41,44] value[46,73]
          attributes[1]: Attribute[87,104] name="type" value="video/webm" name[87,91] value[93,103]
        childNodes[2]: Text[105,110] value="\n    "
        childNodes[3]: Element[110,181] name="source" selfClosing name[111,117] content[181,181] startTag[110,181]
          attributes[0]: Attribute[118,150] name="src" value="/media/examples/flower.mp4" name[118,121] value[123,149]
          attributes[1]: Attribute[163,179] name="type" value="video/mp4" name[163,167] value[169,178]
      childNodes[1]: Text[189,201] value="text after\n\n"
      childNodes[2]: Comment[201,215] value=" #8626 "
      childNodes[3]: Text[215,216] value="\n"
      childNodes[4]: Element[216,324] name="object" name[217,223] content[241,315] startTag[216,241] endTag[315,324]
        attributes: Attribute[224,240] name="data" value="horse.wav" name[224,228] value[230,239]
        childNodes[0]: Element[241,278] name="param" selfClosing name[242,247] content[278,278] startTag[241,278]
          attributes[0]: Attribute[248,263] name="name" value="autoplay" name[248,252] value[254,262]
          attributes[1]: Attribute[264,276] name="value" value="true" name[264,269] value[271,275]
        childNodes[1]: Element[278,315] name="param" selfClosing name[279,284] content[315,315] startTag[278,315]
          attributes[0]: Attribute[285,300] name="name" value="autoplay" name[285,289] value[291,299]
          attributes[1]: Attribute[301,313] name="value" value="true" name[301,306] value[308,312]
      childNodes[5]: Text[324,327] value="1\n\n"
      childNodes[6]: Element[327,377] name="span" name[328,332] content[333,370] startTag[327,333] endTag[370,377]
        childNodes[0]: Element[333,352] name="img" selfClosing name[334,337] content[352,352] startTag[333,352]
          attributes: Attribute[339,350] name="src" value="1.png" name[339,342] value[344,349]
        childNodes[1]: Element[352,370] name="img" selfClosing name[353,356] content[370,370] startTag[352,370]
          attributes: Attribute[357,368] name="src" value="1.png" name[357,360] value[362,367]
      childNodes[7]: Text[377,379] value="1\n"
```

## parses: errors

```
warning[0,28]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<video controls width="250">
    <source src="/media/examples/flower.webm" type="video/webm" />
    <source
    src="/media/examples/flower.mp4"
    type="video/mp4"
  /></video>text after

<!-- #8626 -->
<object data="horse.wav"
  ><param name="autoplay" value="true" /><param
    name="autoplay"
    value="true"
  /></object
>1

<span><img src="1.png" /><img src="1.png" /></span>1

```

## prints {"mode":"minify"}: code

```
<video controls width=250>
    <source src=/media/examples/flower.webm type=video/webm>
    <source src=/media/examples/flower.mp4 type=video/mp4></video>text after

<!-- #8626 -->
<object data=horse.wav><param name=autoplay value=true><param name=autoplay value=true></object>1

<span><img src=1.png><img src=1.png></span>1

```

## prints {"mode":"copy"}: code

```
<video controls width="250">
    <source src="/media/examples/flower.webm"
            type="video/webm">
    <source src="/media/examples/flower.mp4"
            type="video/mp4"
></video>text after

<!-- #8626 -->
<object data="horse.wav"><param name="autoplay" value="true"
><param name="autoplay" value="true"
></object>1

<span><img  src="1.png"
><img src="1.png"
></span>1

```
