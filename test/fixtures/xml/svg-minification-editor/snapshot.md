## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" attr[40,47|49,92|48,49|92,93]" attr[94,104|106,121|105,106|121,122]" attr[123,132|134,135|133,134|135,136]" attr[137,144|146,155|145,146|155,156]" open[0,157|1,4] text[157,159] open[159,166|160,165] text[166,182] close[182,190|184,189] text[190,192] open[192,198|193,197] text[198,220] close[220,227|222,226] open[227,237|228,236] open[237,251|238,250] text[251,268] close[268,283|270,282] close[283,294|285,293] open[294,302|295,301] open[302,305|303,304] text[305,317] close[317,321|319,320] close[321,330|323,329] text[330,332] open[332,342|333,341] attr[348,350|352,366|351,352|366,367]" attr[368,369|371,380|370,371|380,381]" open[342,383|343,347|381,382]/ close[383,394|385,393] open[394,402|395,401] attr[408,410|412,424|411,412|424,425]" attr[426,427|429,438|428,429|438,439]" open[402,441|403,407|439,440]/ close[441,450|443,449] attr[455,459|461,476|460,461|476,477]" open[450,479|451,454|477,478]/ attr[484,488|490,503|489,490|503,504]" open[479,506|480,483|504,505]/ text[506,508] open[508,514|509,513] attr[520,522|524,529|523,524|529,530]" attr[531,532|534,545|533,534|545,546]" attr[547,554|556,561|555,556|561,562]" open[514,564|515,519|562,563]/ close[564,571|566,570] text[571,573] attr[578,583|585,585|584,585|585,586]" attr[587,589|591,591|590,591|591,592]" attr[593,597|599,605|598,599|605,606]" attr[607,612|614,627|613,614|627,628]" attr[629,638|640,644|639,640|644,645]" open[573,647|574,577|645,646]/ text[647,649] open[649,655|650,654] text[655,657] open[657,668|658,666|666,667]/ text[668,669] close[669,676|671,675] text[676,677] close[677,683|679,682] text[683,684] end=684
```

## parses: tree

```
Document[0,684]
  childNodes: Element[0,683] name="svg" name[1,4] content[157,677] startTag[0,157] endTag[677,683]
    attributes[0]: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    attributes[1]: Attribute[40,93] name="xmlns:e" value="http://www.inkscape.org/namespaces/inkscape" name[40,47] value[49,92]
    attributes[2]: Attribute[94,122] name="xmlns:data" value="urn:application" name[94,104] value[106,121]
    attributes[3]: Attribute[123,136] name="e:version" value="1" name[123,132] value[134,135]
    attributes[4]: Attribute[137,156] name="viewBox" value="0 0 10 10" name[137,144] value[146,155]
    childNodes[0]: Text[157,159] value="\n\t"
    childNodes[1]: Element[159,190] name="title" name[160,165] content[166,182] startTag[159,166] endTag[182,190]
      childNodes: Text[166,182] value="Accessible title"
    childNodes[2]: Text[190,192] value="\n\t"
    childNodes[3]: Element[192,227] name="desc" name[193,197] content[198,220] startTag[192,198] endTag[220,227]
      childNodes: Text[198,220] value="Accessible description"
    childNodes[4]: Element[227,294] name="metadata" name[228,236] content[237,283] startTag[227,237] endTag[283,294]
      childNodes: Element[237,283] name="data:license" name[238,250] content[251,268] startTag[237,251] endTag[268,283]
        childNodes: Text[251,268] value="Optional metadata"
    childNodes[5]: Element[294,330] name="e:view" name[295,301] content[302,321] startTag[294,302] endTag[321,330]
      childNodes: Element[302,321] name="g" name[303,304] content[305,317] startTag[302,305] endTag[317,321]
        childNodes: Text[305,317] value="Editor state"
    childNodes[6]: Text[330,332] value="\n\t"
    childNodes[7]: Element[332,394] name="metadata" name[333,341] content[342,383] startTag[332,342] endTag[383,394]
      childNodes: Element[342,383] name="path" selfClosing name[343,347] content[383,383] startTag[342,383]
        attributes[0]: Attribute[348,367] name="id" value="metadata-shape" name[348,350] value[352,366]
        attributes[1]: Attribute[368,381] name="d" value="M1 1H3V3Z" name[368,369] value[371,380]
    childNodes[8]: Element[394,450] name="e:view" name[395,401] content[402,441] startTag[394,402] endTag[441,450]
      childNodes: Element[402,441] name="path" selfClosing name[403,407] content[441,441] startTag[402,441]
        attributes[0]: Attribute[408,425] name="id" value="editor-shape" name[408,410] value[412,424]
        attributes[1]: Attribute[426,439] name="d" value="M4 4H6V6Z" name[426,427] value[429,438]
    childNodes[9]: Element[450,479] name="use" selfClosing name[451,454] content[479,479] startTag[450,479]
      attributes: Attribute[455,477] name="href" value="#metadata-shape" name[455,459] value[461,476]
    childNodes[10]: Element[479,506] name="use" selfClosing name[480,483] content[506,506] startTag[479,506]
      attributes: Attribute[484,504] name="href" value="#editor-shape" name[484,488] value[490,503]
    childNodes[11]: Text[506,508] value="\n\t"
    childNodes[12]: Element[508,571] name="defs" name[509,513] content[514,564] startTag[508,514] endTag[564,571]
      childNodes: Element[514,564] name="path" selfClosing name[515,519] content[564,564] startTag[514,564]
        attributes[0]: Attribute[520,530] name="id" value="shape" name[520,522] value[524,529]
        attributes[1]: Attribute[531,546] name="d" value="M0 0h10v10z" name[531,532] value[534,545]
        attributes[2]: Attribute[547,562] name="e:label" value="Shape" name[547,554] value[556,561]
    childNodes[13]: Text[571,573] value="\n\t"
    childNodes[14]: Element[573,647] name="use" selfClosing name[574,577] content[647,647] startTag[573,647]
      attributes[0]: Attribute[578,586] name="class" name[578,583] value[585,585]
      attributes[1]: Attribute[587,592] name="id" name[587,589] value[591,591]
      attributes[2]: Attribute[593,606] name="href" value="#shape" name[593,597] value[599,605]
      attributes[3]: Attribute[607,628] name="style" value="fill: #ff0000" name[607,612] value[614,627]
      attributes[4]: Attribute[629,645] name="data:flag" value="keep" name[629,638] value[640,644]
    childNodes[15]: Text[647,649] value="\n\t"
    childNodes[16]: Element[649,676] name="text" name[650,654] content[655,669] startTag[649,655] endTag[669,676]
      childNodes[0]: Text[655,657] value="]]"
      childNodes[1]: Element[657,668] name="metadata" selfClosing name[658,666] content[668,668] startTag[657,668]
      childNodes[2]: Text[668,669] value=">"
    childNodes[17]: Text[676,677] value="\n"
```

## prints {"mode":"beautify"}: code

```
<svg
  xmlns="http://www.w3.org/2000/svg"
  xmlns:e="http://www.inkscape.org/namespaces/inkscape"
  xmlns:data="urn:application" e:version="1" viewBox="0 0 10 10"
>
	<title>Accessible title</title>
	<desc>Accessible description</desc><metadata><data:license>Optional metadata</data:license></metadata><e:view><g>Editor state</g></e:view>
	<metadata><path id="metadata-shape" d="M1 1H3V3Z"/></metadata><e:view><path id="editor-shape" d="M4 4H6V6Z"/></e:view><use href="#metadata-shape"/><use href="#editor-shape"/>
	<defs><path id="shape" d="M0 0h10v10z" e:label="Shape"/></defs>
	<use class="" id="" href="#shape" style="fill: #ff0000" data:flag="keep"/>
	<text>]]<metadata/>></text>
</svg>
```

## prints {"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" xmlns:e="http://www.inkscape.org/namespaces/inkscape" xmlns:data="urn:application" e:version="1" viewBox="0 0 10 10">
	<title>Accessible title</title>
	<desc>Accessible description</desc><metadata><data:license>Optional metadata</data:license></metadata><e:view><g>Editor state</g></e:view>
	<metadata><path id="metadata-shape" d="M1 1H3V3Z"/></metadata><e:view><path id="editor-shape" d="M4 4H6V6Z"/></e:view><use href="#metadata-shape"/><use href="#editor-shape"/>
	<defs><path id="shape" d="M0 0h10v10z" e:label="Shape"/></defs>
	<use class="" id="" href="#shape" style="fill: #ff0000" data:flag="keep"/>
	<text>]]<metadata/>></text>
</svg>
```

## prints {"mode":"copy"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" xmlns:e="http://www.inkscape.org/namespaces/inkscape" xmlns:data="urn:application" e:version="1" viewBox="0 0 10 10">
	<title>Accessible title</title>
	<desc>Accessible description</desc><metadata><data:license>Optional metadata</data:license></metadata><e:view><g>Editor state</g></e:view>
	<metadata><path id="metadata-shape" d="M1 1H3V3Z"/></metadata><e:view><path id="editor-shape" d="M4 4H6V6Z"/></e:view><use href="#metadata-shape"/><use href="#editor-shape"/>
	<defs><path id="shape" d="M0 0h10v10z" e:label="Shape"/></defs>
	<use class="" id="" href="#shape" style="fill: #ff0000" data:flag="keep"/>
	<text>]]<metadata/>></text>
</svg>

```
