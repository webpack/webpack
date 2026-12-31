## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" open[0,40|1,4] text[40,42] attr[48,53|55,56|54,55|56,57]" attr[58,64|66,67|65,66|67,68]" attr[69,74|76,107|75,76|107,108]" open[42,110|43,47|108,109]/ text[110,112] attr[118,123|125,126|124,125|126,127]" attr[128,134|136,137|135,136|137,138]" attr[139,144|146,187|145,146|187,188]" open[112,190|113,117|188,189]/ text[190,192] attr[198,203|205,206|204,205|206,207]" attr[208,214|216,217|215,216|217,218]" attr[219,224|226,237|225,226|237,238]" open[192,240|193,197|238,239]/ text[240,242] attr[248,253|255,256|254,255|256,257]" attr[258,264|266,267|265,266|267,268]" attr[269,274|276,285|275,276|285,286]" open[242,288|243,247|286,287]/ text[288,290] attr[296,301|303,304|302,303|304,305]" attr[306,312|314,315|313,314|315,316]" attr[317,322|324,343|323,324|343,344]" open[290,346|291,295|344,345]/ text[346,348] attr[354,359|361,362|360,361|362,363]" attr[364,370|372,373|371,372|373,374]" attr[375,380|382,402|381,382|402,403]" open[348,405|349,353|403,404]/ text[405,407] attr[413,418|420,421|419,420|421,422]" attr[423,429|431,432|430,431|432,433]" attr[434,439|441,462|440,441|462,463]" open[407,465|408,412|463,464]/ text[465,467] attr[473,478|480,482|479,480|482,483]" attr[484,490|492,493|491,492|493,494]" attr[495,500|502,528|501,502|528,529]" open[467,531|468,472|529,530]/ text[531,533] attr[539,544|546,548|545,546|548,549]" attr[550,556|558,559|557,558|559,560]" attr[561,566|568,601|567,568|601,602]" open[533,604|534,538|602,603]/ text[604,606] attr[612,617|619,621|618,619|621,622]" attr[623,629|631,632|630,631|632,633]" attr[634,639|641,662|640,641|662,663]" open[606,665|607,611|663,664]/ text[665,667] attr[673,678|680,682|679,680|682,683]" attr[684,690|692,693|691,692|693,694]" attr[695,700|702,703|701,702|703,704]" open[667,706|668,672|704,705]/ text[706,707] close[707,713|709,712] text[713,714] end=714
```

## parses: tree

```
Document[0,714]
  childNodes: Element[0,713] name="svg" name[1,4] content[40,707] startTag[0,40] endTag[707,713]
    attributes: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    childNodes[0]: Text[40,42] value="\n\t"
    childNodes[1]: Element[42,110] name="rect" selfClosing name[43,47] content[110,110] startTag[42,110]
      attributes[0]: Attribute[48,57] name="width" value="1" name[48,53] value[55,56]
      attributes[1]: Attribute[58,68] name="height" value="1" name[58,64] value[66,67]
      attributes[2]: Attribute[69,108] name="style" value="f\\69ll:/* a;b */red;STROKE:blue" name[69,74] value[76,107]
    childNodes[2]: Text[110,112] value="\n\t"
    childNodes[3]: Element[112,190] name="rect" selfClosing name[113,117] content[190,190] startTag[112,190]
      attributes[0]: Attribute[118,127] name="width" value="2" name[118,123] value[125,126]
      attributes[1]: Attribute[128,138] name="height" value="1" name[128,134] value[136,137]
      attributes[2]: Attribute[139,188] name="style" value="fill:red! IMPORTANT;fill:blue;1x:1;stroke" name[139,144] value[146,187]
    childNodes[4]: Text[190,192] value="\n\t"
    childNodes[5]: Element[192,240] name="rect" selfClosing name[193,197] content[240,240] startTag[192,240]
      attributes[0]: Attribute[198,207] name="width" value="3" name[198,203] value[205,206]
      attributes[1]: Attribute[208,218] name="height" value="1" name[208,214] value[216,217]
      attributes[2]: Attribute[219,238] name="style" value="fill:red!ie" name[219,224] value[226,237]
    childNodes[6]: Text[240,242] value="\n\t"
    childNodes[7]: Element[242,288] name="rect" selfClosing name[243,247] content[288,288] startTag[242,288]
      attributes[0]: Attribute[248,257] name="width" value="4" name[248,253] value[255,256]
      attributes[1]: Attribute[258,268] name="height" value="1" name[258,264] value[266,267]
      attributes[2]: Attribute[269,286] name="style" value="fill:red!" name[269,274] value[276,285]
    childNodes[8]: Text[288,290] value="\n\t"
    childNodes[9]: Element[290,346] name="rect" selfClosing name[291,295] content[346,346] startTag[290,346]
      attributes[0]: Attribute[296,305] name="width" value="5" name[296,301] value[303,304]
      attributes[1]: Attribute[306,316] name="height" value="1" name[306,312] value[314,315]
      attributes[2]: Attribute[317,344] name="style" value="fill:red!!important" name[317,322] value[324,343]
    childNodes[10]: Text[346,348] value="\n\t"
    childNodes[11]: Element[348,405] name="rect" selfClosing name[349,353] content[405,405] startTag[348,405]
      attributes[0]: Attribute[354,363] name="width" value="6" name[354,359] value[361,362]
      attributes[1]: Attribute[364,374] name="height" value="1" name[364,370] value[372,373]
      attributes[2]: Attribute[375,403] name="style" value="fill:red!important x" name[375,380] value[382,402]
    childNodes[12]: Text[405,407] value="\n\t"
    childNodes[13]: Element[407,465] name="rect" selfClosing name[408,412] content[465,465] startTag[407,465]
      attributes[0]: Attribute[413,422] name="width" value="7" name[413,418] value[420,421]
      attributes[1]: Attribute[423,433] name="height" value="1" name[423,429] value[431,432]
      attributes[2]: Attribute[434,463] name="style" value="fill:red);stroke:blue" name[434,439] value[441,462]
    childNodes[14]: Text[465,467] value="\n\t"
    childNodes[15]: Element[467,531] name="rect" selfClosing name[468,472] content[531,531] startTag[467,531]
      attributes[0]: Attribute[473,483] name="width" value="10" name[473,478] value[480,482]
      attributes[1]: Attribute[484,494] name="height" value="1" name[484,490] value[492,493]
      attributes[2]: Attribute[495,529] name="style" value="stroke:blue;--x:{fill:red}" name[495,500] value[502,528]
    childNodes[16]: Text[531,533] value="\n\t"
    childNodes[17]: Element[533,604] name="rect" selfClosing name[534,538] content[604,604] startTag[533,604]
      attributes[0]: Attribute[539,549] name="width" value="12" name[539,544] value[546,548]
      attributes[1]: Attribute[550,560] name="height" value="1" name[550,556] value[558,559]
      attributes[2]: Attribute[561,602] name="style" value="stroke:blue;--X:f(;)/**/ g;-x:';'" name[561,566] value[568,601]
    childNodes[18]: Text[604,606] value="\n\t"
    childNodes[19]: Element[606,665] name="rect" selfClosing name[607,611] content[665,665] startTag[606,665]
      attributes[0]: Attribute[612,622] name="width" value="13" name[612,617] value[619,621]
      attributes[1]: Attribute[623,633] name="height" value="1" name[623,629] value[631,632]
      attributes[2]: Attribute[634,663] name="style" value="fill:/**/;stroke:blue" name[634,639] value[641,662]
    childNodes[20]: Text[665,667] value="\n\t"
    childNodes[21]: Element[667,706] name="rect" selfClosing name[668,672] content[706,706] startTag[667,706]
      attributes[0]: Attribute[673,683] name="width" value="14" name[673,678] value[680,682]
      attributes[1]: Attribute[684,694] name="height" value="1" name[684,690] value[692,693]
      attributes[2]: Attribute[695,704] name="style" value=" " name[695,700] value[702,703]
    childNodes[22]: Text[706,707] value="\n"
```

## prints {"mode":"beautify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
	<rect width="1" height="1" style="f\69ll:/* a;b */red;STROKE:blue"/>
	<rect width="2" height="1" style="fill:red! IMPORTANT;fill:blue;1x:1;stroke"/>
	<rect width="3" height="1" style="fill:red!ie"/>
	<rect width="4" height="1" style="fill:red!"/>
	<rect width="5" height="1" style="fill:red!!important"/>
	<rect width="6" height="1" style="fill:red!important x"/>
	<rect width="7" height="1" style="fill:red);stroke:blue"/>
	<rect width="10" height="1" style="stroke:blue;--x:{fill:red}"/>
	<rect width="12" height="1" style="stroke:blue;--X:f(;)/**/ g;-x:';'"/>
	<rect width="13" height="1" style="fill:/**/;stroke:blue"/>
	<rect width="14" height="1" style=" "/>
</svg>
```

## prints {"mode":"minify","collapseWhitespace":true,"cleanupSvgStructure":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><rect width="1" height="1" fill="red" stroke="blue"/><rect width="2" height="1" fill="red"/><rect width="3" height="1" style="fill:red!ie"/><rect width="4" height="1" style="fill:red!"/><rect width="5" height="1" style="fill:red!!important"/><rect width="6" height="1" style="fill:red!important x"/><rect width="7" height="1" style="fill:red);stroke:blue"/><rect width="10" height="1" style="stroke:blue;--x:{fill:red}"/><rect width="12" height="1" style="stroke:blue;--X:f(;)/**/ g;-x:';'"/><rect width="13" height="1" style="fill:/**/;stroke:blue"/><rect width="14" height="1" style=" "/></svg>
```

## prints {"mode":"copy"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
	<rect width="1" height="1" style="f\69ll:/* a;b */red;STROKE:blue"/>
	<rect width="2" height="1" style="fill:red! IMPORTANT;fill:blue;1x:1;stroke"/>
	<rect width="3" height="1" style="fill:red!ie"/>
	<rect width="4" height="1" style="fill:red!"/>
	<rect width="5" height="1" style="fill:red!!important"/>
	<rect width="6" height="1" style="fill:red!important x"/>
	<rect width="7" height="1" style="fill:red);stroke:blue"/>
	<rect width="10" height="1" style="stroke:blue;--x:{fill:red}"/>
	<rect width="12" height="1" style="stroke:blue;--X:f(;)/**/ g;-x:';'"/>
	<rect width="13" height="1" style="fill:/**/;stroke:blue"/>
	<rect width="14" height="1" style=" "/>
</svg>

```
