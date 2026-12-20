## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" open[0,40|1,4] text[40,42] attr[45,54|56,69|55,56|69,70]" open[42,71|43,44] attr[77,78|80,86|79,80|86,87]" attr[88,97|99,124|98,99|124,125]" open[71,127|72,76|125,126]/ close[127,131|129,130] text[131,133] attr[136,145|147,157|146,147|157,158]" open[133,159|134,135] comment[159,169|163,166|159,163]<!-- attr[175,180|182,183|181,182|183,184]" attr[185,191|193,194|192,193|194,195]" open[169,197|170,174|195,196]/ close[197,201|199,200] text[201,203] attr[206,215|217,225|216,217|225,226]" open[203,227|204,205] attr[232,237|239,240|238,239|240,241]" attr[242,248|250,251|249,250|251,252]" open[227,254|228,231|252,253]/ close[254,258|256,257] text[258,260] attr[263,272|274,282|273,274|282,283]" open[260,284|261,262] attr[290,295|297,298|296,297|298,299]" attr[300,306|308,309|307,308|309,310]" attr[311,316|318,332|317,318|332,333]" open[284,335|285,289|333,334]/ close[335,339|337,338] text[339,341] attr[344,353|355,363|354,355|363,364]" open[341,365|342,343] attr[371,376|378,379|377,378|379,380]" attr[381,387|389,390|388,389|390,391]" open[365,393|366,370|391,392]/ attr[399,404|406,407|405,406|407,408]" attr[409,415|417,418|416,417|418,419]" open[393,421|394,398|419,420]/ close[421,425|423,424] text[425,427] attr[430,439|441,449|440,441|449,450]" open[427,451|428,429] attr[457,459|461,462|460,461|462,463]" attr[464,465|467,473|466,467|473,474]" open[451,476|452,456|474,475]/ close[476,480|478,479] text[480,482] attr[485,494|496,504|495,496|504,505]" open[482,507|483,484|505,506]/ text[507,509] attr[514,518|520,522|519,520|522,523]" open[509,525|510,513|523,524]/ text[525,526] close[526,532|528,531] text[532,533] end=533
```

## parses: tree

```
Document[0,533]
  childNodes: Element[0,532] name="svg" name[1,4] content[40,526] startTag[0,40] endTag[526,532]
    attributes: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    childNodes[0]: Text[40,42] value="\n\t"
    childNodes[1]: Element[42,131] name="g" name[43,44] content[71,127] startTag[42,71] endTag[127,131]
      attributes: Attribute[45,70] name="transform" value="translate(66)" name[45,54] value[56,69]
      childNodes: Element[71,127] name="path" selfClosing name[72,76] content[127,127] startTag[71,127]
        attributes[0]: Attribute[77,87] name="d" value="M0 0h1" name[77,78] value[80,86]
        attributes[1]: Attribute[88,125] name="transform" value="translate(3 15) scale(.7)" name[88,97] value[99,124]
    childNodes[2]: Text[131,133] value="\n\t"
    childNodes[3]: Element[133,201] name="g" name[134,135] content[159,197] startTag[133,159] endTag[197,201]
      attributes: Attribute[136,158] name="transform" value="rotate(45)" name[136,145] value[147,157]
      childNodes[0]: Comment[159,169] value=" c "
      childNodes[1]: Element[169,197] name="rect" selfClosing name[170,174] content[197,197] startTag[169,197]
        attributes[0]: Attribute[175,184] name="width" value="1" name[175,180] value[182,183]
        attributes[1]: Attribute[185,195] name="height" value="1" name[185,191] value[193,194]
    childNodes[4]: Text[201,203] value="\n\t"
    childNodes[5]: Element[203,258] name="g" name[204,205] content[227,254] startTag[203,227] endTag[254,258]
      attributes: Attribute[206,226] name="transform" value="scale(2)" name[206,215] value[217,225]
      childNodes: Element[227,254] name="svg" selfClosing name[228,231] content[254,254] startTag[227,254]
        attributes[0]: Attribute[232,241] name="width" value="1" name[232,237] value[239,240]
        attributes[1]: Attribute[242,252] name="height" value="1" name[242,248] value[250,251]
    childNodes[6]: Text[258,260] value="\n\t"
    childNodes[7]: Element[260,339] name="g" name[261,262] content[284,335] startTag[260,284] endTag[335,339]
      attributes: Attribute[263,283] name="transform" value="scale(2)" name[263,272] value[274,282]
      childNodes: Element[284,335] name="rect" selfClosing name[285,289] content[335,335] startTag[284,335]
        attributes[0]: Attribute[290,299] name="width" value="1" name[290,295] value[297,298]
        attributes[1]: Attribute[300,310] name="height" value="1" name[300,306] value[308,309]
        attributes[2]: Attribute[311,333] name="style" value="transform:none" name[311,316] value[318,332]
    childNodes[8]: Text[339,341] value="\n\t"
    childNodes[9]: Element[341,425] name="g" name[342,343] content[365,421] startTag[341,365] endTag[421,425]
      attributes: Attribute[344,364] name="transform" value="scale(2)" name[344,353] value[355,363]
      childNodes[0]: Element[365,393] name="rect" selfClosing name[366,370] content[393,393] startTag[365,393]
        attributes[0]: Attribute[371,380] name="width" value="1" name[371,376] value[378,379]
        attributes[1]: Attribute[381,391] name="height" value="1" name[381,387] value[389,390]
      childNodes[1]: Element[393,421] name="rect" selfClosing name[394,398] content[421,421] startTag[393,421]
        attributes[0]: Attribute[399,408] name="width" value="1" name[399,404] value[406,407]
        attributes[1]: Attribute[409,419] name="height" value="1" name[409,415] value[417,418]
    childNodes[10]: Text[425,427] value="\n\t"
    childNodes[11]: Element[427,480] name="g" name[428,429] content[451,476] startTag[427,451] endTag[476,480]
      attributes: Attribute[430,450] name="transform" value="scale(2)" name[430,439] value[441,449]
      childNodes: Element[451,476] name="path" selfClosing name[452,456] content[476,476] startTag[451,476]
        attributes[0]: Attribute[457,463] name="id" value="p" name[457,459] value[461,462]
        attributes[1]: Attribute[464,474] name="d" value="M0 0h1" name[464,465] value[467,473]
    childNodes[12]: Text[480,482] value="\n\t"
    childNodes[13]: Element[482,507] name="g" selfClosing name[483,484] content[507,507] startTag[482,507]
      attributes: Attribute[485,505] name="transform" value="scale(2)" name[485,494] value[496,504]
    childNodes[14]: Text[507,509] value="\n\t"
    childNodes[15]: Element[509,525] name="use" selfClosing name[510,513] content[525,525] startTag[509,525]
      attributes: Attribute[514,523] name="href" value="#p" name[514,518] value[520,522]
    childNodes[16]: Text[525,526] value="\n"
```

## prints {"mode":"beautify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
	<g transform="translate(66)"><path d="M0 0h1" transform="translate(3 15) scale(.7)"/></g>
	<g transform="rotate(45)"><!-- c --><rect width="1" height="1"/></g>
	<g transform="scale(2)"><svg width="1" height="1"/></g>
	<g transform="scale(2)"><rect width="1" height="1" style="transform:none"/></g>
	<g transform="scale(2)"><rect width="1" height="1"/><rect width="1" height="1"/></g>
	<g transform="scale(2)"><path id="p" d="M0 0h1"/></g>
	<g transform="scale(2)"/>
	<use href="#p"/>
</svg>
```

## prints {"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
	<g transform="translate(66)"><path d="M0 0h1" transform="translate(3 15) scale(.7)"/></g>
	<g transform="rotate(45)"><rect width="1" height="1"/></g>
	<g transform="scale(2)"><svg width="1" height="1"/></g>
	<g transform="scale(2)"><rect width="1" height="1" style="transform:none"/></g>
	<g transform="scale(2)"><rect width="1" height="1"/><rect width="1" height="1"/></g>
	<g transform="scale(2)"><path id="p" d="M0 0h1"/></g>
	<g transform="scale(2)"/>
	<use href="#p"/>
</svg>
```

## prints {"mode":"minify","collapseWhitespace":true,"cleanupSvgStructure":true,"shortenSvgNumbers":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><path d="M0 0h1" transform="translate(66) translate(3 15) scale(.7)"/><rect width="1" height="1" transform="rotate(45)"/><g transform="scale(2)"><svg width="1" height="1"/></g><g transform="scale(2)"><rect width="1" height="1" style="transform:none"/></g><g transform="scale(2)"><rect width="1" height="1"/><rect width="1" height="1"/></g><g transform="scale(2)"><path id="p" d="M0 0h1"/></g><g transform="scale(2)"/><use href="#p"/></svg>
```

## prints {"mode":"copy"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
	<g transform="translate(66)"><path d="M0 0h1" transform="translate(3 15) scale(.7)"/></g>
	<g transform="rotate(45)"><!-- c --><rect width="1" height="1"/></g>
	<g transform="scale(2)"><svg width="1" height="1"/></g>
	<g transform="scale(2)"><rect width="1" height="1" style="transform:none"/></g>
	<g transform="scale(2)"><rect width="1" height="1"/><rect width="1" height="1"/></g>
	<g transform="scale(2)"><path id="p" d="M0 0h1"/></g>
	<g transform="scale(2)"/>
	<use href="#p"/>
</svg>

```
