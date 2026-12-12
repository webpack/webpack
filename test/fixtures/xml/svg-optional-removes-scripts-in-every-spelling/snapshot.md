## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" attr[40,49|51,77|50,51|77,78]" attr[79,88|90,118|89,90|118,119]" attr[120,132|134,144|133,134|144,145]" attr[146,153|155,183|154,155|183,184]" open[0,185|1,4] text[185,187] attr[194,202|204,223|203,204|223,224]" open[187,225|188,193] attr[231,232|234,236|233,234|236,237]" open[225,238|226,230] text[238,246] close[246,253|248,252] close[253,261|255,260] text[261,263] attr[266,270|272,296|271,272|296,297]" open[263,298|264,265] attr[304,309|311,312|310,311|312,313]" attr[314,320|322,323|321,322|323,324]" open[298,326|299,303|324,325]/ close[326,330|328,329] text[330,332] attr[335,339|341,375|340,341|375,376]" open[332,377|333,334] attr[383,388|390,391|389,390|391,392]" attr[393,399|401,402|400,401|402,403]" open[377,405|378,382|403,404]/ close[405,409|407,408] text[409,411] attr[414,418|420,448|419,420|448,449]" open[411,450|412,413] attr[456,461|463,464|462,463|464,465]" attr[466,472|474,475|473,474|475,476]" open[450,478|451,455|476,477]/ close[478,482|480,481] text[482,484] attr[487,491|493,527|492,493|527,528]" open[484,529|485,486] attr[535,540|542,543|541,542|543,544]" attr[545,551|553,554|552,553|554,555]" open[529,557|530,534|555,556]/ close[557,561|559,560] text[561,563] attr[566,570|572,599|571,572|599,600]" open[563,601|564,565] attr[607,612|614,615|613,614|615,616]" attr[617,623|625,626|624,625|626,627]" open[601,629|602,606|627,628]/ close[629,633|631,632] text[633,635] attr[638,646|648,663|647,648|663,664]" open[635,665|636,637] attr[671,676|678,679|677,678|679,680]" attr[681,687|689,690|688,689|690,691]" open[665,693|666,670|691,692]/ close[693,697|695,696] text[697,699] attr[702,713|715,730|714,715|730,731]" open[699,732|700,701] attr[738,743|745,746|744,745|746,747]" attr[748,754|756,757|755,756|757,758]" open[732,760|733,737|758,759]/ close[760,764|762,763] text[764,766] attr[773,777|779,813|778,779|813,814]" attr[815,820|822,823|821,822|823,824]" attr[825,831|833,834|832,833|834,835]" open[766,837|767,772|835,836]/ text[837,839] attr[854,859|861,862|860,861|862,863]" attr[864,870|872,873|871,872|873,874]" open[839,875|840,853] attr[885,888|890,906|889,890|906,907]" open[875,909|876,884|907,908]/ attr[914,918|920,939|919,920|939,940]" open[909,941|910,913] text[941,945] close[945,951|947,950] close[951,967|953,966] text[967,969] open[969,975|970,974] open[975,978|976,977] text[978,984] close[984,988|986,987] close[988,995|990,994] text[995,996] close[996,1002|998,1001] text[1002,1003] end=1003
```

## parses: tree

```
Document[0,1003]
  childNodes: Element[0,1002] name="svg" name[1,4] content[185,996] startTag[0,185] endTag[996,1002]
    attributes[0]: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    attributes[1]: Attribute[40,78] name="xmlns:svg" value="http://www.w3.org/2000/svg" name[40,49] value[51,77]
    attributes[2]: Attribute[79,119] name="xmlns:uwu" value="http://www.w3.org/1999/xlink" name[79,88] value[90,118]
    attributes[3]: Attribute[120,145] name="xmlns:custom" value="urn:custom" name[120,132] value[134,144]
    attributes[4]: Attribute[146,184] name="xmlns:h" value="http://www.w3.org/1999/xhtml" name[146,153] value[155,183]
    childNodes[0]: Text[185,187] value="\n\t"
    childNodes[1]: Element[187,261] name="svg:a" name[188,193] content[225,253] startTag[187,225] endTag[253,261]
      attributes: Attribute[194,224] name="uwu:href" value="JavaScript:alert(1)" name[194,202] value[204,223]
      childNodes: Element[225,253] name="text" name[226,230] content[238,246] startTag[225,238] endTag[246,253]
        attributes: Attribute[231,237] name="y" value="10" name[231,232] value[234,236]
        childNodes: Text[238,246] value="prefixed"
    childNodes[2]: Text[261,263] value="\n\t"
    childNodes[3]: Element[263,330] name="a" name[264,265] content[298,326] startTag[263,298] endTag[326,330]
      attributes: Attribute[266,297] name="href" value="  vbscript:msgbox(1)" name[266,270] value[272,296]
      childNodes: Element[298,326] name="rect" selfClosing name[299,303] content[326,326] startTag[298,326]
        attributes[0]: Attribute[304,313] name="width" value="1" name[304,309] value[311,312]
        attributes[1]: Attribute[314,324] name="height" value="1" name[314,320] value[322,323]
    childNodes[4]: Text[330,332] value="\n\t"
    childNodes[5]: Element[332,409] name="a" name[333,334] content[377,405] startTag[332,377] endTag[405,409]
      attributes: Attribute[335,376] name="href" value="data:text/html;base64,PHNjcmlwdD4=" name[335,339] value[341,375]
      childNodes: Element[377,405] name="rect" selfClosing name[378,382] content[405,405] startTag[377,405]
        attributes[0]: Attribute[383,392] name="width" value="1" name[383,388] value[390,391]
        attributes[1]: Attribute[393,403] name="height" value="1" name[393,399] value[401,402]
    childNodes[6]: Text[409,411] value="\n\t"
    childNodes[7]: Element[411,482] name="a" name[412,413] content[450,478] startTag[411,450] endTag[478,482]
      attributes: Attribute[414,449] name="href" value="DATA:application/xhtml+xml,x" name[414,418] value[420,448]
      childNodes: Element[450,478] name="rect" selfClosing name[451,455] content[478,478] startTag[450,478]
        attributes[0]: Attribute[456,465] name="width" value="1" name[456,461] value[463,464]
        attributes[1]: Attribute[466,476] name="height" value="1" name[466,472] value[474,475]
    childNodes[8]: Text[482,484] value="\n\t"
    childNodes[9]: Element[484,561] name="a" name[485,486] content[529,557] startTag[484,529] endTag[557,561]
      attributes: Attribute[487,528] name="href" value="data:image/svg+xml;base64,PHN2Zz4=" name[487,491] value[493,527]
      childNodes: Element[529,557] name="rect" selfClosing name[530,534] content[557,557] startTag[529,557]
        attributes[0]: Attribute[535,544] name="width" value="1" name[535,540] value[542,543]
        attributes[1]: Attribute[545,555] name="height" value="1" name[545,551] value[553,554]
    childNodes[10]: Text[561,563] value="\n\t"
    childNodes[11]: Element[563,633] name="a" name[564,565] content[601,629] startTag[563,601] endTag[629,633]
      attributes: Attribute[566,600] name="href" value="data:image/png;base64,iVBOR" name[566,570] value[572,599]
      childNodes: Element[601,629] name="rect" selfClosing name[602,606] content[629,629] startTag[601,629]
        attributes[0]: Attribute[607,616] name="width" value="1" name[607,612] value[614,615]
        attributes[1]: Attribute[617,627] name="height" value="1" name[617,623] value[625,626]
    childNodes[12]: Text[633,635] value="\n\t"
    childNodes[13]: Element[635,697] name="a" name[636,637] content[665,693] startTag[635,665] endTag[693,697]
      attributes: Attribute[638,664] name="xml:href" value="javascript:kept" name[638,646] value[648,663]
      childNodes: Element[665,693] name="rect" selfClosing name[666,670] content[693,693] startTag[665,693]
        attributes[0]: Attribute[671,680] name="width" value="1" name[671,676] value[678,679]
        attributes[1]: Attribute[681,691] name="height" value="1" name[681,687] value[689,690]
    childNodes[14]: Text[697,699] value="\n\t"
    childNodes[15]: Element[699,764] name="a" name[700,701] content[732,760] startTag[699,732] endTag[760,764]
      attributes: Attribute[702,731] name="custom:href" value="javascript:kept" name[702,713] value[715,730]
      childNodes: Element[732,760] name="rect" selfClosing name[733,737] content[760,760] startTag[732,760]
        attributes[0]: Attribute[738,747] name="width" value="1" name[738,743] value[745,746]
        attributes[1]: Attribute[748,758] name="height" value="1" name[748,754] value[756,757]
    childNodes[16]: Text[764,766] value="\n\t"
    childNodes[17]: Element[766,837] name="image" selfClosing name[767,772] content[837,837] startTag[766,837]
      attributes[0]: Attribute[773,814] name="href" value="data:image/svg+xml;base64,PHN2Zz4=" name[773,777] value[779,813]
      attributes[1]: Attribute[815,824] name="width" value="1" name[815,820] value[822,823]
      attributes[2]: Attribute[825,835] name="height" value="1" name[825,831] value[833,834]
    childNodes[18]: Text[837,839] value="\n\t"
    childNodes[19]: Element[839,967] name="foreignObject" name[840,853] content[875,951] startTag[839,875] endTag[951,967]
      attributes[0]: Attribute[854,863] name="width" value="1" name[854,859] value[861,862]
      attributes[1]: Attribute[864,874] name="height" value="1" name[864,870] value[872,873]
      childNodes[0]: Element[875,909] name="h:iframe" selfClosing name[876,884] content[909,909] startTag[875,909]
        attributes: Attribute[885,907] name="src" value="data:text/html,x" name[885,888] value[890,906]
      childNodes[1]: Element[909,951] name="h:a" name[910,913] content[941,945] startTag[909,941] endTag[945,951]
        attributes: Attribute[914,940] name="href" value="https://example.com" name[914,918] value[920,939]
        childNodes: Text[941,945] value="kept"
    childNodes[20]: Text[967,969] value="\n\t"
    childNodes[21]: Element[969,995] name="text" name[970,974] content[975,988] startTag[969,975] endTag[988,995]
      childNodes: Element[975,988] name="a" name[976,977] content[978,984] startTag[975,978] endTag[984,988]
        childNodes: Text[978,984] value=" text "
    childNodes[22]: Text[995,996] value="\n"
```

## prints {"mode":"beautify"}: code

```
<svg
  xmlns="http://www.w3.org/2000/svg" xmlns:svg="http://www.w3.org/2000/svg"
  xmlns:uwu="http://www.w3.org/1999/xlink" xmlns:custom="urn:custom"
  xmlns:h="http://www.w3.org/1999/xhtml"
>
	<svg:a uwu:href="JavaScript:alert(1)"><text y="10">prefixed</text></svg:a>
	<a href="&#32; vbscript:msgbox(1)"><rect width="1" height="1"/></a>
	<a href="data:text/html;base64,PHNjcmlwdD4="><rect width="1" height="1"/></a>
	<a href="DATA:application/xhtml+xml,x"><rect width="1" height="1"/></a>
	<a href="data:image/svg+xml;base64,PHN2Zz4="><rect width="1" height="1"/></a>
	<a href="data:image/png;base64,iVBOR"><rect width="1" height="1"/></a>
	<a xml:href="javascript:kept"><rect width="1" height="1"/></a>
	<a custom:href="javascript:kept"><rect width="1" height="1"/></a>
	<image href="data:image/svg+xml;base64,PHN2Zz4=" width="1" height="1"/>
	<foreignObject width="1" height="1"><h:iframe src="data:text/html,x"/><h:a href="https://example.com">kept</h:a></foreignObject>
	<text><a> text </a></text>
</svg>
```

## prints {"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" xmlns:svg="http://www.w3.org/2000/svg" xmlns:uwu="http://www.w3.org/1999/xlink" xmlns:custom="urn:custom" xmlns:h="http://www.w3.org/1999/xhtml">
	<svg:a uwu:href="JavaScript:alert(1)"><text y="10">prefixed</text></svg:a>
	<a href="  vbscript:msgbox(1)"><rect width="1" height="1"/></a>
	<a href="data:text/html;base64,PHNjcmlwdD4="><rect width="1" height="1"/></a>
	<a href="DATA:application/xhtml+xml,x"><rect width="1" height="1"/></a>
	<a href="data:image/svg+xml;base64,PHN2Zz4="><rect width="1" height="1"/></a>
	<a href="data:image/png;base64,iVBOR"><rect width="1" height="1"/></a>
	<a xml:href="javascript:kept"><rect width="1" height="1"/></a>
	<a custom:href="javascript:kept"><rect width="1" height="1"/></a>
	<image href="data:image/svg+xml;base64,PHN2Zz4=" width="1" height="1"/>
	<foreignObject width="1" height="1"><h:iframe src="data:text/html,x"/><h:a href="https://example.com">kept</h:a></foreignObject>
	<text><a> text </a></text>
</svg>
```

## prints {"mode":"minify","collapseWhitespace":true,"removeSvgScripts":true,"cleanupSvgStructure":true,"removeUnusedSvgNamespaces":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg" xmlns:custom="urn:custom" xmlns:h="http://www.w3.org/1999/xhtml"><text y="10">prefixed</text><rect width="1" height="1"/><rect width="1" height="1"/><rect width="1" height="1"/><rect width="1" height="1"/><a href="data:image/png;base64,iVBOR"><rect width="1" height="1"/></a><a xml:href="javascript:kept"><rect width="1" height="1"/></a><a custom:href="javascript:kept"><rect width="1" height="1"/></a><image href="data:image/svg+xml;base64,PHN2Zz4=" width="1" height="1"/><foreignObject width="1" height="1"><h:iframe/><h:a href="https://example.com">kept</h:a></foreignObject><text><a> text </a></text></svg>
```

## prints {"mode":"copy"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" xmlns:svg="http://www.w3.org/2000/svg" xmlns:uwu="http://www.w3.org/1999/xlink" xmlns:custom="urn:custom" xmlns:h="http://www.w3.org/1999/xhtml">
	<svg:a uwu:href="JavaScript:alert(1)"><text y="10">prefixed</text></svg:a>
	<a href="&#32; vbscript:msgbox(1)"><rect width="1" height="1"/></a>
	<a href="data:text/html;base64,PHNjcmlwdD4="><rect width="1" height="1"/></a>
	<a href="DATA:application/xhtml+xml,x"><rect width="1" height="1"/></a>
	<a href="data:image/svg+xml;base64,PHN2Zz4="><rect width="1" height="1"/></a>
	<a href="data:image/png;base64,iVBOR"><rect width="1" height="1"/></a>
	<a xml:href="javascript:kept"><rect width="1" height="1"/></a>
	<a custom:href="javascript:kept"><rect width="1" height="1"/></a>
	<image href="data:image/svg+xml;base64,PHN2Zz4=" width="1" height="1"/>
	<foreignObject width="1" height="1"><h:iframe src="data:text/html,x"/><h:a href="https://example.com">kept</h:a></foreignObject>
	<text><a> text </a></text>
</svg>

```
