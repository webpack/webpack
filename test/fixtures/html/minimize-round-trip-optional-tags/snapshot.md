## tokenizes: tokens

```
open[0,7|1,6] open[7,16|8,15] text[16,36] close[36,46|38,45] open[46,56|47,55] open[56,61|57,60] open[61,66|62,65] close[66,77|68,76] open[77,84|78,83] open[84,88|85,87] open[88,92|89,91] text[92,93] close[93,98|95,97] close[98,103|100,102] close[103,111|105,110] close[111,119|113,118] text[119,120] open[120,127|121,126] open[127,136|128,135] text[136,170] close[170,180|172,179] text[180,181] open[181,191|182,190] open[191,196|192,195] close[196,207|198,206] open[207,211|208,210] open[211,215|212,214] text[215,216] close[216,221|218,220] close[221,226|223,225] close[226,234|228,233] text[234,235] open[235,242|236,241] open[242,251|243,250] text[251,284] close[284,294|286,293] comment[294,302|298,299|294,298]<!-- open[302,306|303,305] open[306,310|307,309] text[310,311] close[311,316|313,315] close[316,321|318,320] close[321,329|323,328] text[329,330] open[330,337|331,336] open[337,347|338,346] open[347,352|348,351] close[352,363|354,362] open[363,373|364,372] open[373,378|374,377] close[378,389|380,388] open[389,393|390,392] open[393,397|394,396] text[397,398] close[398,403|400,402] close[403,408|405,407] close[408,416|410,415] text[416,417] open[417,424|418,423] attr[434,438|440,441|439,440|441,442]" open[424,443|425,433] open[443,448|444,447] close[448,459|450,458] open[459,463|460,462] open[463,467|464,466] text[467,468] close[468,473|470,472] close[473,478|475,477] close[478,486|480,485] text[486,487] open[487,494|488,493] open[494,504|495,503] comment[504,516|508,513|504,508]<!-- open[516,521|517,520] close[521,532|523,531] open[532,536|533,535] open[536,540|537,539] text[540,541] close[541,546|543,545] close[546,551|548,550] close[551,559|553,558] text[559,560] open[560,567|561,566] open[567,577|568,576] close[577,588|579,587] open[588,592|589,591] open[592,596|593,595] text[596,597] close[597,602|599,601] close[602,607|604,606] close[607,615|609,614] text[615,616] open[616,619|617,618] text[619,676] close[676,680|678,679] text[680,681] open[681,688|682,687] text[688,703] close[703,711|705,710] text[711,712] end=712
```

## parses: tree

```
Document[0,712]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,119] name="table" name[1,6] content[7,111] startTag[0,7] endTag[111,119]
        childNodes[0]: Element[7,46] name="caption" name[8,15] content[16,36] startTag[7,16] endTag[36,46]
          childNodes: Text[16,36] value="caption end tag goes"
        childNodes[1]: Element[46,66] name="colgroup" name[47,55] content[56,66] startTag[46,56]
          childNodes[0]: Element[56,61] name="col" selfClosing name[57,60] content[61,61] startTag[56,61]
          childNodes[1]: Element[61,66] name="col" selfClosing name[62,65] content[66,66] startTag[61,66]
        childNodes[2]: Element[77,103] name="tbody" name[78,83] content[84,103] startTag[77,84]
          childNodes: Element[84,98] name="tr" name[85,87] content[88,98] startTag[84,88]
            childNodes: Element[88,98] name="td" name[89,91] content[92,93] startTag[88,92] endTag[93,98]
              childNodes: Text[92,93] value="a"
      childNodes[1]: Text[119,120] value="\n"
      childNodes[2]: Element[120,234] name="table" name[121,126] content[127,226] startTag[120,127] endTag[226,234]
        childNodes[0]: Element[127,180] name="caption" name[128,135] content[136,170] startTag[127,136] endTag[170,180]
          childNodes: Text[136,170] value="whitespace behind it keeps the tag"
        childNodes[1]: Text[180,181] value=" "
        childNodes[2]: Element[181,196] name="colgroup" name[182,190] content[191,196] startTag[181,191]
          childNodes: Element[191,196] name="col" selfClosing name[192,195] content[196,196] startTag[191,196]
        childNodes[3]: Element[207,226] name="tbody" name[208,210] content[211,226]
          childNodes: Element[207,221] name="tr" name[208,210] content[211,221] startTag[207,211]
            childNodes: Element[211,221] name="td" name[212,214] content[215,216] startTag[211,215] endTag[216,221]
              childNodes: Text[215,216] value="a"
      childNodes[3]: Text[234,235] value="\n"
      childNodes[4]: Element[235,329] name="table" name[236,241] content[242,321] startTag[235,242] endTag[321,329]
        childNodes[0]: Element[242,294] name="caption" name[243,250] content[251,284] startTag[242,251] endTag[284,294]
          childNodes: Text[251,284] value="a comment behind it keeps the tag"
        childNodes[1]: Comment[294,302] value="c"
        childNodes[2]: Element[302,321] name="tbody" name[303,305] content[306,321]
          childNodes: Element[302,316] name="tr" name[303,305] content[306,316] startTag[302,306]
            childNodes: Element[306,316] name="td" name[307,309] content[310,311] startTag[306,310] endTag[311,316]
              childNodes: Text[310,311] value="a"
      childNodes[5]: Text[329,330] value="\n"
      childNodes[6]: Element[330,416] name="table" name[331,336] content[337,408] startTag[330,337] endTag[408,416]
        childNodes[0]: Element[337,352] name="colgroup" name[338,346] content[347,352] startTag[337,347]
          childNodes: Element[347,352] name="col" selfClosing name[348,351] content[352,352] startTag[347,352]
        childNodes[1]: Element[363,378] name="colgroup" name[364,372] content[373,378] startTag[363,373]
          childNodes: Element[373,378] name="col" selfClosing name[374,377] content[378,378] startTag[373,378]
        childNodes[2]: Element[389,408] name="tbody" name[390,392] content[393,408]
          childNodes: Element[389,403] name="tr" name[390,392] content[393,403] startTag[389,393]
            childNodes: Element[393,403] name="td" name[394,396] content[397,398] startTag[393,397] endTag[398,403]
              childNodes: Text[397,398] value="a"
      childNodes[7]: Text[416,417] value="\n"
      childNodes[8]: Element[417,486] name="table" name[418,423] content[424,478] startTag[417,424] endTag[478,486]
        childNodes[0]: Element[424,448] name="colgroup" name[425,433] content[443,448] startTag[424,443]
          attributes: Attribute[434,442] name="span" value="2" name[434,438] value[440,441]
          childNodes: Element[443,448] name="col" selfClosing name[444,447] content[448,448] startTag[443,448]
        childNodes[1]: Element[459,478] name="tbody" name[460,462] content[463,478]
          childNodes: Element[459,473] name="tr" name[460,462] content[463,473] startTag[459,463]
            childNodes: Element[463,473] name="td" name[464,466] content[467,468] startTag[463,467] endTag[468,473]
              childNodes: Text[467,468] value="a"
      childNodes[9]: Text[486,487] value="\n"
      childNodes[10]: Element[487,559] name="table" name[488,493] content[494,551] startTag[487,494] endTag[551,559]
        childNodes[0]: Element[494,521] name="colgroup" name[495,503] content[504,521] startTag[494,504]
          childNodes[0]: Comment[504,516] value="first"
          childNodes[1]: Element[516,521] name="col" selfClosing name[517,520] content[521,521] startTag[516,521]
        childNodes[1]: Element[532,551] name="tbody" name[533,535] content[536,551]
          childNodes: Element[532,546] name="tr" name[533,535] content[536,546] startTag[532,536]
            childNodes: Element[536,546] name="td" name[537,539] content[540,541] startTag[536,540] endTag[541,546]
              childNodes: Text[540,541] value="a"
      childNodes[11]: Text[559,560] value="\n"
      childNodes[12]: Element[560,615] name="table" name[561,566] content[567,607] startTag[560,567] endTag[607,615]
        childNodes[0]: Element[567,577] name="colgroup" name[568,576] content[577,577] startTag[567,577]
        childNodes[1]: Element[588,607] name="tbody" name[589,591] content[592,607]
          childNodes: Element[588,602] name="tr" name[589,591] content[592,602] startTag[588,592]
            childNodes: Element[592,602] name="td" name[593,595] content[596,597] startTag[592,596] endTag[597,602]
              childNodes: Text[596,597] value="a"
      childNodes[13]: Text[615,616] value="\n"
      childNodes[14]: Element[616,680] name="p" name[617,618] content[619,676] startTag[616,619] endTag[676,680]
        childNodes: Text[619,676] value="a > b < c & d, and a bare > run >>>"
      childNodes[15]: Text[680,681] value="\n"
      childNodes[16]: Element[681,711] name="title" name[682,687] content[688,703] startTag[681,688] endTag[703,711]
        childNodes: Text[688,703] value="title > text"
      childNodes[17]: Text[711,712] value="\n"
```

## parses: errors

```
warning[0,7]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<table
  ><caption>caption end tag goes</caption
  ><colgroup><col /><col /></colgroup
  ><tbody><tr><td>a</td></tr></tbody></table
>
<table
  ><caption
    >whitespace behind it keeps the tag</caption
  > <colgroup><col /></colgroup
  ><tr><td>a</td></tr></table
>
<table
  ><caption>a comment behind it keeps the tag</caption
  ><!--c--><tr><td>a</td></tr></table
>
<table
  ><colgroup><col /></colgroup
  ><colgroup><col /></colgroup
  ><tr><td>a</td></tr></table
>
<table><colgroup span="2"><col /></colgroup><tr><td>a</td></tr></table>
<table><colgroup><!--first--><col /></colgroup><tr><td>a</td></tr></table>
<table><colgroup></colgroup><tr><td>a</td></tr></table>
<p>a &gt; b &lt; c &amp; d, and a bare &gt; run &gt;&gt;&gt;</p>
<title>title &gt; text</title>

```

## prints {"mode":"minify"}: code

```
<table><caption>caption end tag goes<col><col><tr><td>a</table>
<table><caption>whitespace behind it keeps the tag</caption> <col><tr><td>a</table>
<table><caption>a comment behind it keeps the tag<tr><td>a</table>
<table><col><colgroup><col><tr><td>a</table>
<table><colgroup span=2><col><tr><td>a</table>
<table><col><tr><td>a</table>
<table><colgroup><tr><td>a</table>
<p>a > b < c & d, and a bare > run >>></p>
<title>title > text</title>

```

## prints {"mode":"copy"}: code

```
<table><caption>caption end tag goes</caption><colgroup><col><col></colgroup><tbody><tr><td>a</td></tr></tbody></table>
<table><caption>whitespace behind it keeps the tag</caption> <colgroup><col></colgroup><tr><td>a</td></tr></table>
<table><caption>a comment behind it keeps the tag</caption><!--c--><tr><td>a</td></tr></table>
<table><colgroup><col></colgroup><colgroup><col></colgroup><tr><td>a</td></tr></table>
<table><colgroup span="2"><col></colgroup><tr><td>a</td></tr></table>
<table><colgroup><!--first--><col></colgroup><tr><td>a</td></tr></table>
<table><colgroup></colgroup><tr><td>a</td></tr></table>
<p>a &gt; b &lt; c &amp; d, and a bare &gt; run &gt;&gt;&gt;</p>
<title>title &gt; text</title>

```
