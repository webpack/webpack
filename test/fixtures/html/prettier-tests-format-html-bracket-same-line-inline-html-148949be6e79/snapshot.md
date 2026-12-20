## tokenizes: tokens

```
text[0,1] attr[7,26|28,88|27,28|88,89]" open[1,90|2,6] text[90,96] close[96,103|98,102] text[103,104] attr[110,129|131,191|130,131|191,192]" open[104,193|105,109] close[193,200|195,199] text[200,201] attr[208,213|215,216|214,215|216,217]" open[201,218|202,206] text[218,222] close[222,229|224,228] text[229,230] attr[236,255|257,317|256,257|317,318]" open[230,319|231,235] text[319,325] close[325,332|327,331] text[332,333] attr[340,345|347,348|346,347|348,349]" open[333,350|334,338] text[350,354] close[354,361|356,360] attr[367,386|388,448|387,388|448,449]" open[361,450|362,366] text[450,456] close[456,463|458,462] text[463,464] attr[471,476|478,479|477,478|479,480]" open[464,481|465,469] text[481,485] close[485,492|487,491] attr[499,504|506,507|505,506|507,508]" open[492,509|493,497] text[509,513] close[513,520|515,519] attr[527,532|534,535|533,534|535,536]" open[520,537|521,525] text[537,541] close[541,548|543,547] attr[555,560|562,563|561,562|563,564]" open[548,565|549,553] text[565,569] close[569,576|571,575] attr[583,588|590,591|589,590|591,592]" open[576,593|577,581] text[593,597] close[597,604|599,603] text[604,605] end=605
```

## parses: tree

```
Document[0,605]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[1,103] name="span" name[2,6] content[90,96] startTag[1,90] endTag[96,103]
        attributes: Attribute[7,89] name="long_long_attribute" value="long_long_long_long_long_long_long_long_long_long_long_value" name[7,26] value[28,88]
        childNodes: Text[90,96] value="\ntext\n"
      childNodes[1]: Text[103,104] value="\n"
      childNodes[2]: Element[104,200] name="span" name[105,109] content[193,193] startTag[104,193] endTag[193,200]
        attributes: Attribute[110,192] name="long_long_attribute" value="long_long_long_long_long_long_long_long_long_long_long_value" name[110,129] value[131,191]
      childNodes[3]: Text[200,201] value="\n"
      childNodes[4]: Element[201,229] name="span" name[202,206] content[218,222] startTag[201,218] endTag[222,229]
        attributes: Attribute[208,217] name="class" value="a" name[208,213] value[215,216]
        childNodes: Text[218,222] value="text"
      childNodes[5]: Text[229,230] value="\n"
      childNodes[6]: Element[230,332] name="span" name[231,235] content[319,325] startTag[230,319] endTag[325,332]
        attributes: Attribute[236,318] name="long_long_attribute" value="long_long_long_long_long_long_long_long_long_long_long_value" name[236,255] value[257,317]
        childNodes: Text[319,325] value="\ntext\n"
      childNodes[7]: Text[332,333] value="\n"
      childNodes[8]: Element[333,361] name="span" name[334,338] content[350,354] startTag[333,350] endTag[354,361]
        attributes: Attribute[340,349] name="class" value="a" name[340,345] value[347,348]
        childNodes: Text[350,354] value="text"
      childNodes[9]: Element[361,463] name="span" name[362,366] content[450,456] startTag[361,450] endTag[456,463]
        attributes: Attribute[367,449] name="long_long_attribute" value="long_long_long_long_long_long_long_long_long_long_long_value" name[367,386] value[388,448]
        childNodes: Text[450,456] value="\ntext\n"
      childNodes[10]: Text[463,464] value="\n"
      childNodes[11]: Element[464,492] name="span" name[465,469] content[481,485] startTag[464,481] endTag[485,492]
        attributes: Attribute[471,480] name="class" value="a" name[471,476] value[478,479]
        childNodes: Text[481,485] value="text"
      childNodes[12]: Element[492,520] name="span" name[493,497] content[509,513] startTag[492,509] endTag[513,520]
        attributes: Attribute[499,508] name="class" value="a" name[499,504] value[506,507]
        childNodes: Text[509,513] value="text"
      childNodes[13]: Element[520,548] name="span" name[521,525] content[537,541] startTag[520,537] endTag[541,548]
        attributes: Attribute[527,536] name="class" value="a" name[527,532] value[534,535]
        childNodes: Text[537,541] value="text"
      childNodes[14]: Element[548,576] name="span" name[549,553] content[565,569] startTag[548,565] endTag[569,576]
        attributes: Attribute[555,564] name="class" value="a" name[555,560] value[562,563]
        childNodes: Text[565,569] value="text"
      childNodes[15]: Element[576,604] name="span" name[577,581] content[593,597] startTag[576,593] endTag[597,604]
        attributes: Attribute[583,592] name="class" value="a" name[583,588] value[590,591]
        childNodes: Text[593,597] value="text"
      childNodes[16]: Text[604,605] value="\n"
```

## parses: errors

```
warning[1,90]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<span
  long_long_attribute="long_long_long_long_long_long_long_long_long_long_long_value"
>
text
</span>
<span
  long_long_attribute="long_long_long_long_long_long_long_long_long_long_long_value"
></span>
<span class="a">text</span>
<span
  long_long_attribute="long_long_long_long_long_long_long_long_long_long_long_value"
>
text
</span>
<span class="a">text</span><span
  long_long_attribute="long_long_long_long_long_long_long_long_long_long_long_value"
>
text
</span>
<span class="a">text</span><span class="a">text</span><span class="a"
  >text</span
><span class="a">text</span><span class="a">text</span>

```

## prints {"mode":"minify"}: code

```
<span long_long_attribute=long_long_long_long_long_long_long_long_long_long_long_value>
text
</span>
<span long_long_attribute=long_long_long_long_long_long_long_long_long_long_long_value></span>
<span class=a>text</span>
<span long_long_attribute=long_long_long_long_long_long_long_long_long_long_long_value>
text
</span>
<span class=a>text</span><span long_long_attribute=long_long_long_long_long_long_long_long_long_long_long_value>
text
</span>
<span class=a>text</span><span class=a>text</span><span class=a>text</span><span class=a>text</span><span class=a>text</span>

```

## prints {"mode":"copy"}: code

```

<span long_long_attribute="long_long_long_long_long_long_long_long_long_long_long_value">
text
</span>
<span long_long_attribute="long_long_long_long_long_long_long_long_long_long_long_value"></span>
<span  class="a">text</span>
<span long_long_attribute="long_long_long_long_long_long_long_long_long_long_long_value">
text
</span>
<span  class="a">text</span><span long_long_attribute="long_long_long_long_long_long_long_long_long_long_long_value">
text
</span>
<span  class="a">text</span><span  class="a">text</span><span  class="a">text</span><span  class="a">text</span><span  class="a">text</span>

```
