## tokenizes: tokens

```
open[0,7|1,6] open[7,11|8,10] close[11,20|13,19] close[20,24|22,23] close[24,29|26,28] close[29,33|31,32] close[33,37|35,36] close[37,46|39,45] close[46,50|48,49] close[50,58|52,57] close[58,63|60,62] close[63,69|65,68] close[69,75|71,74] close[75,83|77,82] close[83,90|85,89] close[90,99|92,98] close[99,104|101,103] close[104,109|106,108] close[109,114|111,113] close[114,119|116,118] close[119,124|121,123] close[124,129|126,128] close[129,136|131,135] close[136,141|138,140] close[141,145|143,144] close[145,151|147,150] close[151,159|153,158] close[159,166|161,165] close[166,174|168,173] close[174,183|176,182] close[183,191|185,190] close[191,196|193,195] close[196,201|198,200] close[201,206|203,205] close[206,214|208,213] close[214,221|216,220] close[221,228|223,227] close[228,236|230,235] close[236,241|238,240] close[241,249|243,248] close[249,255|251,254] close[255,262|257,261] close[262,269|264,268] close[269,280|271,279] close[280,290|282,289] close[290,298|292,297] close[298,307|300,306] close[307,311|309,310] close[311,316|313,315] close[316,321|318,320] close[321,331|323,330] close[331,342|333,341] close[342,350|344,349] close[350,358|352,357] close[358,366|360,365] close[366,376|368,375] close[376,389|378,388] close[389,398|391,397] close[398,404|400,403] close[404,410|406,409] close[410,415|412,414] close[415,426|417,425] close[426,436|428,435] close[436,443|438,442] close[443,448|445,447] close[448,453|450,452] close[453,458|455,457] close[458,465|460,464] close[465,471|467,470] close[471,478|473,477] close[478,487|480,486] close[487,497|489,496] close[497,506|499,505] close[506,513|508,512] close[513,524|515,523] close[524,531|526,530] close[531,540|533,539] close[540,548|542,547] close[548,558|550,557] close[558,568|560,567] close[568,579|570,578] close[579,590|581,589] close[590,601|592,600] close[601,610|603,609] close[610,622|612,621] close[622,633|624,632] end=633
```

## parses: tree

```
Document[0,633]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[136,141] name="br" selfClosing name[137,140] content[141,136] endTag[136,141]
      childNodes[1]: Element[0,191] name="table" name[1,6] content[7,183] startTag[0,7] endTag[183,191]
        childNodes: Element[7,183] name="tbody" name[8,10] content[11,183]
          childNodes: Element[7,183] name="tr" name[8,10] content[11,183] startTag[7,11]
      childNodes[2]: Element[307,311] name="p" name[308,310] content[311,307] endTag[307,311]
```

## parses: errors

```
warning[0,7]:expected-doctype-but-got-start-tag warning[11,20]:unexpected-end-tag-implies-table-voodoo warning[11,20]:unexpected-end-tag warning[20,24]:unexpected-end-tag-implies-table-voodoo warning[20,24]:unexpected-end-tag warning[24,29]:unexpected-end-tag-implies-table-voodoo warning[24,29]:unexpected-end-tag warning[29,33]:unexpected-end-tag-implies-table-voodoo warning[29,33]:unexpected-end-tag warning[33,37]:unexpected-end-tag-implies-table-voodoo warning[33,37]:unexpected-end-tag warning[37,46]:unexpected-end-tag-implies-table-voodoo warning[37,46]:unexpected-end-tag warning[46,50]:unexpected-end-tag-implies-table-voodoo warning[46,50]:unexpected-end-tag warning[50,58]:unexpected-end-tag-implies-table-voodoo warning[50,58]:unexpected-end-tag warning[58,63]:unexpected-end-tag-implies-table-voodoo warning[58,63]:unexpected-end-tag warning[63,69]:unexpected-end-tag-implies-table-voodoo warning[63,69]:unexpected-end-tag warning[69,75]:unexpected-end-tag-implies-table-voodoo warning[69,75]:unexpected-end-tag warning[75,83]:unexpected-end-tag-implies-table-voodoo warning[75,83]:unexpected-end-tag warning[83,90]:unexpected-end-tag-implies-table-voodoo warning[83,90]:unexpected-end-tag warning[90,99]:unexpected-end-tag-implies-table-voodoo warning[90,99]:unexpected-end-tag warning[99,104]:unexpected-end-tag-implies-table-voodoo warning[99,104]:unexpected-end-tag warning[104,109]:unexpected-end-tag-implies-table-voodoo warning[104,109]:unexpected-end-tag warning[109,114]:unexpected-end-tag-implies-table-voodoo warning[109,114]:unexpected-end-tag warning[114,119]:unexpected-end-tag-implies-table-voodoo warning[114,119]:unexpected-end-tag warning[119,124]:unexpected-end-tag-implies-table-voodoo warning[119,124]:unexpected-end-tag warning[124,129]:unexpected-end-tag-implies-table-voodoo warning[124,129]:unexpected-end-tag warning[129,136]:unexpected-end-tag-in-table-row warning[136,141]:unexpected-end-tag-implies-table-voodoo warning[136,141]:unexpected-end-tag-treated-as warning[141,145]:unexpected-end-tag-implies-table-voodoo warning[141,145]:unexpected-end-tag warning[145,151]:unexpected-end-tag-implies-table-voodoo warning[145,151]:unexpected-end-tag warning[151,159]:unexpected-end-tag-implies-table-voodoo warning[151,159]:unexpected-end-tag warning[159,166]:unexpected-end-tag-implies-table-voodoo warning[159,166]:unexpected-end-tag warning[166,174]:unexpected-end-tag-implies-table-voodoo warning[166,174]:unexpected-end-tag warning[174,183]:unexpected-end-tag-implies-table-voodoo warning[174,183]:unexpected-end-tag warning[191,196]:unexpected-end-tag warning[196,201]:unexpected-end-tag warning[201,206]:unexpected-end-tag warning[206,214]:unexpected-end-tag warning[214,221]:unexpected-end-tag warning[221,228]:unexpected-end-tag warning[228,236]:unexpected-end-tag warning[236,241]:unexpected-end-tag warning[241,249]:unexpected-end-tag warning[249,255]:unexpected-end-tag warning[255,262]:unexpected-end-tag warning[262,269]:unexpected-end-tag warning[269,280]:unexpected-end-tag warning[280,290]:unexpected-end-tag warning[290,298]:unexpected-end-tag warning[298,307]:unexpected-end-tag warning[307,311]:unexpected-end-tag warning[311,316]:unexpected-end-tag warning[316,321]:unexpected-end-tag warning[321,331]:unexpected-end-tag warning[331,342]:unexpected-end-tag warning[342,350]:unexpected-end-tag warning[350,358]:unexpected-end-tag warning[358,366]:unexpected-end-tag warning[366,376]:unexpected-end-tag warning[376,389]:unexpected-end-tag warning[389,398]:unexpected-end-tag warning[398,404]:unexpected-end-tag warning[404,410]:unexpected-end-tag warning[410,415]:unexpected-end-tag warning[415,426]:unexpected-end-tag warning[426,436]:unexpected-end-tag warning[436,443]:unexpected-end-tag warning[443,448]:unexpected-end-tag warning[448,453]:unexpected-end-tag warning[453,458]:unexpected-end-tag warning[458,465]:unexpected-end-tag warning[465,471]:unexpected-end-tag warning[471,478]:unexpected-end-tag warning[478,487]:unexpected-end-tag warning[487,497]:unexpected-end-tag warning[497,506]:unexpected-end-tag warning[513,524]:expected-eof-but-got-end-tag warning[513,524]:unexpected-end-tag warning[524,531]:unexpected-end-tag warning[531,540]:unexpected-end-tag warning[540,548]:unexpected-end-tag warning[548,558]:unexpected-end-tag warning[558,568]:unexpected-end-tag warning[568,579]:unexpected-end-tag warning[579,590]:unexpected-end-tag warning[590,601]:unexpected-end-tag warning[601,610]:unexpected-end-tag warning[610,622]:unexpected-end-tag warning[622,633]:unexpected-end-tag
```

## prints {"mode":"beautify"}: code

```
<br /><table><tr></tr></table><p></p></html>
```

## prints {"mode":"minify"}: code

```
<br><table><tr></table><p></html>
```

## prints {"mode":"copy"}: code

```
<table><tr></strong></b></em></i></u></strike></s></blink></tt></pre></big></small></font></select></h1></h2></h3></h4></h5></h6></body></br></a></img></title></span></style></script></table></th></td></tr></frame></area></link></param></hr></input></col></base></meta></basefont></bgsound></embed></spacer></p></dd></dt></caption></colgroup></tbody></tfoot></thead></address></blockquote></center></dir></div></dl></fieldset></listing></menu></ol></ul></li></nobr></wbr></form></button></marquee></object></html></frameset></head></iframe></image></isindex></noembed></noframes></noscript></optgroup></option></plaintext></textarea>
```
