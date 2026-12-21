## tokenizes: tokens

```
attr[9,11|13,19|12,13|19,20]" attr[21,31|33,33|32,33|33,34]" attr[35,40|42,51|41,42|51,52]' open[0,53|1,8] text[53,56] attr[64,65|67,70|66,67|70,71]" attr[72,73|75,78|74,75|78,79]' open[56,80|57,63] text[80,84] close[84,93|86,92] text[93,96] attr[104,105|109,112|108,109|112,113]" attr[115,116|120,123|119,120|123,124]' open[96,126|97,103] text[126,132] close[132,141|134,140] text[141,144] attr[152,157|158,163] attr[164,168|169,174] attr[175,181|-1,-1] attr[182,191|193,199|192,193|199,200]" open[144,201|145,151] text[201,209] close[209,218|211,217] text[218,221] open[221,226|222,225] attr[229,234|236,241|235,236|241,242]" open[226,243|227,228] attr[249,250|252,253|251,252|253,254]" attr[255,256|258,259|257,258|259,260]" open[243,263|244,248|261,262]/ close[263,267|265,266] close[267,273|269,272] text[273,276] attr[283,289|-1,-1] attr[290,299|301,307|300,301|307,308]" open[276,311|277,282|309,310]/ text[311,314] attr[320,325|327,339|326,327|339,340]" open[314,341|315,319] text[341,347] close[347,354|349,353] text[354,355] close[355,365|357,364] text[365,366] attr[371,384|-1,-1] attr[385,390|392,413|391,392|413,414]' attr[415,420|422,442|421,422|442,443]" attr[444,454|456,474|455,456|474,475]" open[366,476|367,370] close[476,482|478,481] text[482,483] attr[498,511|513,517|512,513|517,518]" open[483,519|484,497] text[519,524] close[524,540|526,539] text[540,541] attr[549,554|556,643|555,556|643,644]" open[541,645|542,548] close[645,654|647,653] text[654,655] attr[663,668|670,703|669,670|703,704]" open[655,705|656,662] close[705,714|707,713] text[714,715] attr[720,725|727,746|726,727|746,747]" open[715,748|716,719] close[748,754|750,753] text[754,755] attr[760,766|768,812|767,768|812,813]" open[755,816|756,759|814,815]/ text[816,817] attr[822,828|830,871|829,830|871,872]" open[817,875|818,821|873,874]/ text[875,876] attr[881,887|889,919|888,889|919,920]" open[876,921|877,880] close[921,927|923,926] text[927,928] attr[933,944|946,976|945,946|976,977]" open[928,980|929,932|978,979]/ text[980,981] attr[984,989|991,1039|990,991|1039,1040]' open[981,1041|982,983] text[1041,1047] close[1047,1051|1049,1050] text[1051,1052] open[1052,1057|1053,1056] open[1057,1062|1058,1060|1060,1061]/ attr[1067,1072|1074,1078|1073,1074|1078,1079]' open[1062,1080|1063,1066] text[1080,1091] close[1091,1097|1093,1096] close[1097,1103|1099,1102] text[1103,1104] comment[1104,1146|1108,1143|1104,1108]<!-- text[1146,1147] comment[1147,1178|1151,1175|1147,1151]<!-- text[1178,1179] comment[1179,1221|1183,1218|1179,1183]<!-- text[1221,1222] end=1222
```

## parses: tree

```
Document[0,1222]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,365] name="section" name[1,8] content[53,355] startTag[0,53] endTag[355,365]
        attributes[0]: Attribute[9,20] name="id" value="sample" name[9,11] value[13,19]
        attributes[1]: Attribute[21,34] name="data-empty" name[21,31] value[33,33]
        attributes[2]: Attribute[35,52] name="title" value="a \"quote\"" name[35,40] value[42,51]
        childNodes[0]: Text[53,56] value="\n  "
        childNodes[1]: Element[56,93] name="x-item" name[57,63] content[80,84] startTag[56,80] endTag[84,93]
          attributes[0]: Attribute[64,71] name="a" value="one" name[64,65] value[67,70]
          attributes[1]: Attribute[72,79] name="b" value="two" name[72,73] value[75,78]
          childNodes: Text[80,84] value="text"
        childNodes[2]: Text[93,96] value="\n  "
        childNodes[3]: Element[96,141] name="x-item" name[97,103] content[126,132] startTag[96,126] endTag[132,141]
          attributes[0]: Attribute[104,113] name="a" value="one" name[104,105] value[109,112]
          attributes[1]: Attribute[115,124] name="b" value="two" name[115,116] value[120,123]
          childNodes: Text[126,132] value="spaced"
        childNodes[4]: Text[141,144] value="\n  "
        childNodes[5]: Element[144,218] name="x-item" name[145,151] content[201,209] startTag[144,201] endTag[209,218]
          attributes[0]: Attribute[152,163] name="class" value="small" name[152,157] value[158,163]
          attributes[1]: Attribute[164,174] name="href" value="/path" name[164,168] value[169,174]
          attributes[2]: Attribute[175,181] name="hidden" name[175,181]
          attributes[3]: Attribute[182,200] name="data-note" value="quoted" name[182,191] value[193,199]
          childNodes: Text[201,209] value="unquoted"
        childNodes[6]: Text[218,221] value="\n  "
        childNodes[7]: Element[221,273] name="svg" svg name[222,225] content[226,267] startTag[221,226] endTag[267,273]
          childNodes: Element[226,267] name="g" svg name[227,228] content[243,263] startTag[226,243] endTag[263,267]
            attributes: Attribute[229,242] name="class" value="small" name[229,234] value[236,241]
            childNodes: Element[243,263] name="rect" svg selfClosing name[244,248] content[263,263] startTag[243,263]
              attributes[0]: Attribute[249,254] name="x" value="1" name[249,250] value[252,253]
              attributes[1]: Attribute[255,260] name="y" value="2" name[255,256] value[258,259]
        childNodes[8]: Text[273,276] value="\n  "
        childNodes[9]: Element[276,311] name="input" selfClosing name[277,282] content[311,311] startTag[276,311]
          attributes[0]: Attribute[283,289] name="hidden" name[283,289]
          attributes[1]: Attribute[290,308] name="data-note" value="quoted" name[290,299] value[301,307]
        childNodes[10]: Text[311,314] value="\n  "
        childNodes[11]: Element[314,354] name="span" name[315,319] content[341,347] startTag[314,341] endTag[347,354]
          attributes: Attribute[320,340] name="title" value="first\nsecond" name[320,325] value[327,339]
          childNodes: Text[341,347] value="opaque"
        childNodes[12]: Text[354,355] value="\n"
      childNodes[1]: Text[365,366] value="\n"
      childNodes[2]: Element[366,482] name="div" name[367,370] content[476,476] startTag[366,476] endTag[476,482]
        attributes[0]: Attribute[371,384] name="casesensitive" name[371,384]
        attributes[1]: Attribute[385,414] name="title" value="John \"ShotGun\" Nelson" name[385,390] value[392,413]
        attributes[2]: Attribute[415,443] name="class" value="first\n  second first" name[415,420] value[422,442]
        attributes[3]: Attribute[444,475] name="data-value" value="keep  these\nspaces" name[444,454] value[456,474]
      childNodes[3]: Text[482,483] value="\n"
      childNodes[4]: Element[483,540] name="casesensitive" name[484,497] content[519,524] startTag[483,519] endTag[524,540]
        attributes: Attribute[498,518] name="casesensitive" value="true" name[498,511] value[513,517]
        childNodes: Text[519,524] value="hello"
      childNodes[5]: Text[540,541] value="\n"
      childNodes[6]: Element[541,654] name="iframe" name[542,548] content[645,645] startTag[541,645] endTag[645,654]
        attributes: Attribute[549,644] name="allow" value="   camera;; microphone;;; payment 'self'; CAMERA https://EXAMPLE.com:443; camera 'none'" name[549,554] value[556,643]
      childNodes[7]: Text[654,655] value="\n"
      childNodes[8]: Element[655,714] name="iframe" name[656,662] content[705,705] startTag[655,705] endTag[705,714]
        attributes: Attribute[663,704] name="allow" value="camera 'broken token'; microphone" name[663,668] value[670,703]
      childNodes[9]: Text[714,715] value="\n"
      childNodes[10]: Element[715,754] name="div" name[716,719] content[748,748] startTag[715,748] endTag[748,754]
        attributes: Attribute[720,747] name="allow" value="camera ; microphone" name[720,725] value[727,746]
      childNodes[11]: Text[754,755] value="\n"
      childNodes[12]: Element[755,816] name="img" selfClosing name[756,759] content[816,816] startTag[755,816]
        attributes: Attribute[760,813] name="srcset" value="data:image/png;base64,AAAA 1x, second.png 2x" name[760,766] value[768,812]
      childNodes[13]: Text[816,817] value="\n"
      childNodes[14]: Element[817,875] name="img" selfClosing name[818,821] content[875,875] startTag[817,875]
        attributes: Attribute[822,872] name="srcset" value="first.png 400w 100h, second.png 500w 200h" name[822,828] value[830,871]
      childNodes[15]: Text[875,876] value="\n"
      childNodes[16]: Element[876,927] name="div" name[877,880] content[921,921] startTag[876,921] endTag[921,927]
        attributes: Attribute[881,920] name="srcset" value=" first.png 1x,  second.png 2x " name[881,887] value[889,919]
      childNodes[17]: Text[927,928] value="\n"
      childNodes[18]: Element[928,980] name="img" selfClosing name[929,932] content[980,980] startTag[928,980]
        attributes: Attribute[933,977] name="imagesrcset" value=" first.png 1x,  second.png 2x " name[933,944] value[946,976]
      childNodes[19]: Text[980,981] value="\n"
      childNodes[20]: Element[981,1051] name="p" name[982,983] content[1041,1047] startTag[981,1041] endTag[1047,1051]
        attributes: Attribute[984,1040] name="title" value="Ŕ Ƞ \" \" \" ' €" name[984,989] value[991,1039]
        childNodes: Text[1041,1047] value="quotes"
      childNodes[21]: Text[1051,1052] value="\n"
      childNodes[22]: Element[1052,1103] name="pre" name[1053,1056] content[1057,1097] startTag[1052,1057] endTag[1097,1103]
        childNodes[0]: Element[1057,1062] name="hr" selfClosing name[1058,1060] content[1062,1062] startTag[1057,1062]
        childNodes[1]: Element[1062,1097] name="div" name[1063,1066] content[1080,1091] startTag[1062,1080] endTag[1091,1097]
          attributes: Attribute[1067,1079] name="class" value="keep" name[1067,1072] value[1074,1078]
          childNodes: Text[1080,1091] value="  keep\nthis"
      childNodes[23]: Text[1103,1104] value="\n"
      childNodes[24]: Comment[1104,1146] value="[if IE 5]>This is IE 5<br><![endif]"
      childNodes[25]: Text[1146,1147] value="\n"
      childNodes[26]: Comment[1147,1178] value="[if IE]><table><![endif]"
      childNodes[27]: Text[1178,1179] value="\n"
      childNodes[28]: Comment[1179,1221] value="[iffy]>not a condition<br><![endif]"
      childNodes[29]: Text[1221,1222] value="\n"
```

## parses: errors

```
warning[0,53]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<section id="sample" data-empty="" title='a "quote"'>
  <x-item a="one" b="two">text</x-item>
  <x-item a="one" b="two">spaced</x-item>
  <x-item class="small" href="/path" hidden data-note="quoted">unquoted</x-item>
  <svg><g class="small"><rect x="1" y="2" /></g></svg>
  <input hidden data-note="quoted" />
  <span
    title="first
second"
    >opaque</span
  >
</section>
<div
  CaseSensitive
  title='John "ShotGun" Nelson'
  class="first second first"
  data-value="keep  these
spaces"
></div>
<CaseSensitive CaseSensitive="true">hello</CaseSensitive>
<iframe
  allow="
    camera;
    microphone;
    payment 'self';
    CAMERA https://EXAMPLE.com:443;
    camera 'none';
  "
></iframe>
<iframe allow="camera 'broken token'; microphone"></iframe>
<div allow="camera ; microphone"></div>
<img srcset="data:image/png;base64,AAAA 1x, second.png 2x" />
<img srcset="first.png 400w 100h, second.png 500w 200h" />
<div srcset=" first.png 1x,  second.png 2x "></div>
<img imagesrcset=" first.png 1x,  second.png 2x " />
<p title="&#340; &#x220; &#34; &#x22; &quot; ' &euro;">quotes</p>
<pre><HR/><DIV CLASS='keep'>  keep
this</DIV></pre>
<!--[if IE 5]>This is IE 5<br /><![endif]-->
<!--[if IE]><table><![endif]-->
<!--[iffy]>not a condition<br><![endif]-->

```

## prints {"mode":"minify"}: code

```
<section id=sample data-empty title='a "quote"'>
  <x-item a=one b=two>text</x-item>
  <x-item a=one b=two>spaced</x-item>
  <x-item class=small href=/path hidden data-note=quoted>unquoted</x-item>
  <svg><g class=small><rect x=1 y=2 /></g></svg>
  <input hidden data-note=quoted>
  <span title="first
second">opaque</span>
</section>
<div casesensitive title='John "ShotGun" Nelson' class="first second" data-value="keep  these
spaces"></div>
<casesensitive casesensitive=true>hello</casesensitive>
<iframe allow="   camera;; microphone;;; payment 'self'; CAMERA https://EXAMPLE.com:443; camera 'none'"></iframe>
<iframe allow="camera 'broken token'; microphone"></iframe>
<div allow="camera ; microphone"></div>
<img srcset="data:image/png;base64,AAAA 1x,second.png 2x">
<img srcset="first.png 400w 100h,second.png 500w 200h">
<div srcset="first.png 1x,second.png 2x"></div>
<img imagesrcset="first.png 1x,second.png 2x">
<p title='Ŕ Ƞ " " " &#39; €'>quotes</p>
<pre><hr><div class=keep>  keep
this</div></pre>
<!--[if IE 5]>This is IE 5<br><![endif]-->
<!--[if IE]><table><![endif]-->
<!--[iffy]>not a condition<br><![endif]-->

```

## prints {"mode":"beautify","printWidth":16,"tabWidth":4}: code

```
<section
    id="sample"
    data-empty=""
    title='a "quote"'
>
  <x-item
        a="one"
        b="two"
        >text</x-item
    >
  <x-item
        a="one"
        b="two"
        >spaced</x-item
    >
  <x-item
        class="small"
        href="/path"
        hidden
        data-note="quoted"
        >unquoted</x-item
    >
  <svg
        ><g
            class="small"
            ><rect x="1" y="2" /></g
        ></svg
    >
  <input
        hidden
        data-note="quoted"
    />
  <span
        title="first
second"
        >opaque</span
    >
</section>
<div
    CaseSensitive
    title='John "ShotGun" Nelson'
    class="first second first"
    data-value="keep  these
spaces"
></div>
<CaseSensitive
    CaseSensitive="true"
    >hello</CaseSensitive
>
<iframe
    allow="
        camera;
        microphone;
        payment 'self';
        CAMERA https://EXAMPLE.com:443;
        camera 'none';
    "
></iframe>
<iframe
    allow="camera 'broken token'; microphone"
></iframe>
<div
    allow="camera ; microphone"
></div>
<img
    srcset="
        data:image/png;base64,AAAA 1x,
        second.png                 2x
    "
/>
<img
    srcset="first.png 400w 100h, second.png 500w 200h"
/>
<div
    srcset=" first.png 1x,  second.png 2x "
></div>
<img
    imagesrcset=" first.png 1x,  second.png 2x "
/>
<p
    title="&#340; &#x220; &#34; &#x22; &quot; ' &euro;"
    >quotes</p
>
<pre
    ><HR/><DIV CLASS='keep'>  keep
this</DIV></pre>
<!--[if IE 5]>This is IE 5<br /><![endif]-->
<!--[if IE]><table><![endif]-->
<!--[iffy]>not a condition<br><![endif]-->

```

## prints {"mode":"beautify","printWidth":120}: code

```
<section id="sample" data-empty="" title='a "quote"'>
  <x-item a="one" b="two">text</x-item>
  <x-item a="one" b="two">spaced</x-item>
  <x-item class="small" href="/path" hidden data-note="quoted">unquoted</x-item>
  <svg><g class="small"><rect x="1" y="2" /></g></svg>
  <input hidden data-note="quoted" />
  <span
    title="first
second"
    >opaque</span
  >
</section>
<div
  CaseSensitive
  title='John "ShotGun" Nelson'
  class="first second first"
  data-value="keep  these
spaces"
></div>
<CaseSensitive CaseSensitive="true">hello</CaseSensitive>
<iframe allow="camera; microphone; payment 'self'; CAMERA https://EXAMPLE.com:443; camera 'none'"></iframe>
<iframe allow="camera 'broken token'; microphone"></iframe>
<div allow="camera ; microphone"></div>
<img srcset="data:image/png;base64,AAAA 1x, second.png 2x" />
<img srcset="first.png 400w 100h, second.png 500w 200h" />
<div srcset=" first.png 1x,  second.png 2x "></div>
<img imagesrcset=" first.png 1x,  second.png 2x " />
<p title="&#340; &#x220; &#34; &#x22; &quot; ' &euro;">quotes</p>
<pre><HR/><DIV CLASS='keep'>  keep
this</DIV></pre>
<!--[if IE 5]>This is IE 5<br /><![endif]-->
<!--[if IE]><table><![endif]-->
<!--[iffy]>not a condition<br><![endif]-->

```

## prints {"mode":"copy"}: code

```
<section id="sample" data-empty="" title='a "quote"'>
  <x-item a="one" b='two'>text</x-item>
  <x-item a = "one"  b = 'two' >spaced</x-item>
  <x-item class=small href=/path hidden data-note="quoted">unquoted</x-item>
  <svg><g class="small"><rect x="1" y="2" /></g></svg>
  <input hidden data-note="quoted" />
  <span title="first
second">opaque</span>
</section>
<div CaseSensitive title='John "ShotGun" Nelson' class="first
  second first" data-value="keep  these
spaces"></div>
<CaseSensitive CaseSensitive="true">hello</CaseSensitive>
<iframe allow="   camera;; microphone;;; payment 'self'; CAMERA https://EXAMPLE.com:443; camera 'none'"></iframe>
<iframe allow="camera 'broken token'; microphone"></iframe>
<div allow="camera ; microphone"></div>
<img srcset="data:image/png;base64,AAAA 1x, second.png 2x" />
<img srcset="first.png 400w 100h, second.png 500w 200h" />
<div srcset=" first.png 1x,  second.png 2x "></div>
<img imagesrcset=" first.png 1x,  second.png 2x " />
<p title='&#340; &#x220; &#34; &#x22; &quot; &apos; &euro;'>quotes</p>
<pre><HR/><DIV CLASS='keep'>  keep
this</DIV></pre>
<!--[if IE 5]>This is IE 5<br><![endif]-->
<!--[if IE]><table><![endif]-->
<!--[iffy]>not a condition<br><![endif]-->

```
