## tokenizes: tokens

```
attr[3,7|9,31|8,9|31,32]" attr[33,38|40,56|39,40|56,57]" open[0,58|1,2] text[58,59] attr[65,70|72,96|71,72|96,97]" open[59,98|60,64] attr[104,109|111,140|110,111|140,141]" open[98,142|99,103] text[142,143] close[143,151|145,149] attr[157,162|164,197|163,164|197,198]" open[151,199|152,156] text[199,200] close[200,208|202,206] attr[214,219|221,249|220,221|249,250]" open[208,251|209,213] text[251,252] close[252,260|254,258] attr[266,271|273,308|272,273|308,309]" open[260,310|261,265] text[310,311] close[311,319|313,317] attr[325,330|332,359|331,332|359,360]" open[319,361|320,324] text[361,362] close[362,370|364,368] attr[376,381|383,412|382,383|412,413]" open[370,414|371,375] text[414,415] close[415,423|417,421] attr[429,434|436,474|435,436|474,475]" open[423,476|424,428] text[476,478] close[478,485|480,484] close[485,492|487,491] text[492,493] close[493,497|495,496] text[497,499] attr[505,510|512,516|511,512|516,517]" open[499,518|500,504] attr[524,529|531,539|530,531|539,540]" open[518,541|519,523] attr[547,552|554,566|553,554|566,567]" open[541,568|542,546] text[568,569] close[569,576|571,575] attr[582,587|589,605|588,589|605,606]" open[576,607|577,581] text[607,608] close[608,615|610,614] close[615,623|617,621] attr[629,634|636,644|635,636|644,645]" open[623,646|624,628] attr[652,657|659,681|658,659|681,682]" open[646,683|647,651] text[683,684] close[684,691|686,690] attr[697,702|704,716|703,704|716,717]" open[691,718|692,696] text[718,719] close[719,726|721,725] attr[732,737|739,755|738,739|755,756]" open[726,757|727,731] text[757,758] close[758,765|760,764] close[765,772|767,771] close[772,779|774,778] text[779,780] end=780
```

## parses: tree

```
Document[0,780]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,497] name="a" name[1,2] content[58,493] startTag[0,58] endTag[493,497]
        attributes[0]: Attribute[3,32] name="href" value="/wiki/Help:IPA/English" name[3,7] value[9,31]
        attributes[1]: Attribute[33,57] name="title" value="Help:IPA/English" name[33,38] value[40,56]
        childNodes[0]: Text[58,59] value="/"
        childNodes[1]: Element[59,492] name="span" name[60,64] content[98,485] startTag[59,98] endTag[485,492]
          attributes: Attribute[65,97] name="style" value="border-bottom:1px dotted" name[65,70] value[72,96]
          childNodes[0]: Element[98,151] name="span" name[99,103] content[142,143] startTag[98,142] endTag[143,151]
            attributes: Attribute[104,141] name="title" value="/ˌ/: secondary stress follows" name[104,109] value[111,140]
            childNodes: Text[142,143] value="ˌ"
          childNodes[1]: Element[151,208] name="span" name[152,156] content[199,200] startTag[151,199] endTag[200,208]
            attributes: Attribute[157,198] name="title" value="/ɪ/: 'i' in 'kit'" name[157,162] value[164,197]
            childNodes: Text[199,200] value="ɪ"
          childNodes[2]: Element[208,260] name="span" name[209,213] content[251,252] startTag[208,251] endTag[252,260]
            attributes: Attribute[214,250] name="title" value="'l' in 'lie'" name[214,219] value[221,249]
            childNodes: Text[251,252] value="l"
          childNodes[3]: Element[260,319] name="span" name[261,265] content[310,311] startTag[260,310] endTag[311,319]
            attributes: Attribute[266,309] name="title" value="/ə/: 'a' in 'about'" name[266,271] value[273,308]
            childNodes: Text[310,311] value="ə"
          childNodes[4]: Element[319,370] name="span" name[320,324] content[361,362] startTag[319,361] endTag[362,370]
            attributes: Attribute[325,360] name="title" value="/ˈ/: primary stress follows" name[325,330] value[332,359]
            childNodes: Text[361,362] value="ˈ"
          childNodes[5]: Element[370,423] name="span" name[371,375] content[414,415] startTag[370,414] endTag[415,423]
            attributes: Attribute[376,413] name="title" value="'n' in 'nigh'" name[376,381] value[383,412]
            childNodes: Text[414,415] value="n"
          childNodes[6]: Element[423,485] name="span" name[424,428] content[476,478] startTag[423,476] endTag[478,485]
            attributes: Attribute[429,475] name="title" value="/ɔɪ/: 'oi' in 'choice'" name[429,434] value[436,474]
            childNodes: Text[476,478] value="ɔɪ"
        childNodes[2]: Text[492,493] value="/"
      childNodes[1]: Text[497,499] value="\n\n"
      childNodes[2]: Element[499,779] name="span" name[500,504] content[518,772] startTag[499,518] endTag[772,779]
        attributes: Attribute[505,517] name="class" value="word" name[505,510] value[512,516]
        childNodes[0]: Element[518,623] name="span" name[519,523] content[541,615] startTag[518,541] endTag[615,623]
          attributes: Attribute[524,540] name="class" value="syllable" name[524,529] value[531,539]
          childNodes[0]: Element[541,576] name="span" name[542,546] content[568,569] startTag[541,568] endTag[569,576]
            attributes: Attribute[547,567] name="class" value="letter vowel" name[547,552] value[554,566]
            childNodes: Text[568,569] value="i"
          childNodes[1]: Element[576,615] name="span" name[577,581] content[607,608] startTag[576,607] endTag[608,615]
            attributes: Attribute[582,606] name="class" value="letter consonant" name[582,587] value[589,605]
            childNodes: Text[607,608] value="p"
        childNodes[1]: Element[623,772] name="span" name[624,628] content[646,765] startTag[623,646] endTag[765,772]
          attributes: Attribute[629,645] name="class" value="syllable" name[629,634] value[636,644]
          childNodes[0]: Element[646,691] name="span" name[647,651] content[683,684] startTag[646,683] endTag[684,691]
            attributes: Attribute[652,682] name="class" value="letter consonant onset" name[652,657] value[659,681]
            childNodes: Text[683,684] value="s"
          childNodes[1]: Element[691,726] name="span" name[692,696] content[718,719] startTag[691,718] endTag[719,726]
            attributes: Attribute[697,717] name="class" value="letter vowel" name[697,702] value[704,716]
            childNodes: Text[718,719] value="u"
          childNodes[2]: Element[726,765] name="span" name[727,731] content[757,758] startTag[726,757] endTag[758,765]
            attributes: Attribute[732,756] name="class" value="letter consonant" name[732,737] value[739,755]
            childNodes: Text[757,758] value="m"
      childNodes[3]: Text[779,780] value="\n"
```

## parses: errors

```
warning[0,58]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<a href="/wiki/Help:IPA/English" title="Help:IPA/English"
  >/<span style="border-bottom:1px dotted"
    ><span title="/ˌ/: secondary stress follows">ˌ</span
    ><span title="/ɪ/: &#39;i&#39; in &#39;kit&#39;">ɪ</span
    ><span title="&#39;l&#39; in &#39;lie&#39;">l</span
    ><span title="/ə/: &#39;a&#39; in &#39;about&#39;">ə</span
    ><span title="/ˈ/: primary stress follows">ˈ</span
    ><span title="&#39;n&#39; in &#39;nigh&#39;">n</span
    ><span title="/ɔɪ/: &#39;oi&#39; in &#39;choice&#39;">ɔɪ</span></span
  >/</a
>

<span class="word"
  ><span class="syllable"
    ><span class="letter vowel">i</span
    ><span class="letter consonant">p</span></span
  ><span class="syllable"
    ><span class="letter consonant onset">s</span
    ><span class="letter vowel">u</span
    ><span class="letter consonant">m</span></span
  ></span
>

```

## prints {"mode":"minify"}: code

```
<a href=/wiki/Help:IPA/English title=Help:IPA/English>/<span style="border-bottom:1px dotted"><span title="/ˌ/: secondary stress follows">ˌ</span><span title="/ɪ/: 'i' in 'kit'">ɪ</span><span title="'l' in 'lie'">l</span><span title="/ə/: 'a' in 'about'">ə</span><span title="/ˈ/: primary stress follows">ˈ</span><span title="'n' in 'nigh'">n</span><span title="/ɔɪ/: 'oi' in 'choice'">ɔɪ</span></span>/</a>

<span class=word><span class=syllable><span class="letter vowel">i</span><span class="letter consonant">p</span></span><span class=syllable><span class="letter consonant onset">s</span><span class="letter vowel">u</span><span class="letter consonant">m</span></span></span>

```

## prints {"mode":"copy"}: code

```
<a href="/wiki/Help:IPA/English" title="Help:IPA/English">/<span style="border-bottom:1px dotted"><span title="/ˌ/: secondary stress follows">ˌ</span
><span title="/ɪ/: &#39;i&#39; in &#39;kit&#39;">ɪ</span
><span title="&#39;l&#39; in &#39;lie&#39;">l</span
><span title="/ə/: &#39;a&#39; in &#39;about&#39;">ə</span
><span title="/ˈ/: primary stress follows">ˈ</span
><span title="&#39;n&#39; in &#39;nigh&#39;">n</span
><span title="/ɔɪ/: &#39;oi&#39; in &#39;choice&#39;">ɔɪ</span></span>/</a>

<span class="word"><span class="syllable"><span class="letter vowel">i</span><span class="letter consonant">p</span></span
><span class="syllable"><span class="letter consonant onset">s</span><span class="letter vowel">u</span><span class="letter consonant">m</span></span></span>

```
