## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" attr[40,51|53,81|52,53|81,82]" attr[83,90|92,97|91,92|97,98]" attr[99,106|108,113|107,108|113,114]" attr[115,122|124,129|123,124|129,130]" open[0,131|1,4] text[131,133] attr[149,151|153,154|152,153|154,155]" open[133,156|134,148] attr[162,172|174,181|173,174|181,182]" open[156,184|157,161|182,183]/ close[184,201|186,200] text[201,203] attr[219,221|223,224|222,223|224,225]" attr[226,236|238,240|237,238|240,241]" attr[242,248|250,251|249,250|251,252]" attr[253,259|261,262|260,261|262,263]" attr[264,270|272,273|271,272|273,274]" open[203,276|204,218|274,275]/ text[276,278] attr[284,286|288,289|287,288|289,290]" attr[291,292|294,305|293,294|305,306]" open[278,308|279,283|306,307]/ text[308,310] attr[316,321|323,326|322,323|326,327]" attr[328,334|336,339|335,336|339,340]" attr[341,345|347,354|346,347|354,355]" attr[356,365|367,370|366,367|370,371]" open[310,373|311,315|371,372]/ text[373,375] attr[380,390|392,394|391,392|394,395]" open[375,397|376,379|395,396]/ text[397,399] open[399,408|400,406|406,407]/ text[408,410] open[410,416|411,415] text[416,423] close[423,430|425,429] text[430,431] close[431,437|433,436] text[437,438] end=438
```

## parses: tree

```
Document[0,438]
  childNodes: Element[0,437] name="svg" name[1,4] content[131,431] startTag[0,131] endTag[431,437]
    attributes[0]: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    attributes[1]: Attribute[40,82] name="xmlns:xlink" value="http://www.w3.org/1999/xlink" name[40,51] value[53,81]
    attributes[2]: Attribute[83,98] name="xmlns:x" value="urn:x" name[83,90] value[92,97]
    attributes[3]: Attribute[99,114] name="xmlns:y" value="urn:y" name[99,106] value[108,113]
    attributes[4]: Attribute[115,130] name="xmlns:z" value="urn:z" name[115,122] value[124,129]
    childNodes[0]: Text[131,133] value="\n\t"
    childNodes[1]: Element[133,201] name="linearGradient" name[134,148] content[156,184] startTag[133,156] endTag[184,201]
      attributes: Attribute[149,155] name="id" value="a" name[149,151] value[153,154]
      childNodes: Element[156,184] name="stop" selfClosing name[157,161] content[184,184] startTag[156,184]
        attributes: Attribute[162,182] name="stop-color" value="#a8c4cc" name[162,172] value[174,181]
    childNodes[2]: Text[201,203] value="\n\t"
    childNodes[3]: Element[203,276] name="linearGradient" selfClosing name[204,218] content[276,276] startTag[203,276]
      attributes[0]: Attribute[219,225] name="id" value="b" name[219,221] value[223,224]
      attributes[1]: Attribute[226,241] name="xlink:href" value="#a" name[226,236] value[238,240]
      attributes[2]: Attribute[242,252] name="x:note" value="1" name[242,248] value[250,251]
      attributes[3]: Attribute[253,263] name="y:note" value="2" name[253,259] value[261,262]
      attributes[4]: Attribute[264,274] name="z:note" value="3" name[264,270] value[272,273]
    childNodes[4]: Text[276,278] value="\n\t"
    childNodes[5]: Element[278,308] name="path" selfClosing name[279,283] content[308,308] startTag[278,308]
      attributes[0]: Attribute[284,290] name="id" value="p" name[284,286] value[288,289]
      attributes[1]: Attribute[291,306] name="d" value="M0 0h10v10z" name[291,292] value[294,305]
    childNodes[6]: Text[308,310] value="\n\t"
    childNodes[7]: Element[310,373] name="rect" selfClosing name[311,315] content[373,373] startTag[310,373]
      attributes[0]: Attribute[316,327] name="width" value="150" name[316,321] value[323,326]
      attributes[1]: Attribute[328,340] name="height" value="150" name[328,334] value[336,339]
      attributes[2]: Attribute[341,355] name="fill" value="url(#b)" name[341,345] value[347,354]
      attributes[3]: Attribute[356,371] name="data-note" value="x:y" name[356,365] value[367,370]
    childNodes[8]: Text[373,375] value="\n\t"
    childNodes[9]: Element[375,397] name="use" selfClosing name[376,379] content[397,397] startTag[375,397]
      attributes: Attribute[380,395] name="xlink:href" value="#p" name[380,390] value[392,394]
    childNodes[10]: Text[397,399] value="\n\t"
    childNodes[11]: Element[399,408] name="y:data" selfClosing name[400,406] content[408,408] startTag[399,408]
    childNodes[12]: Text[408,410] value="\n\t"
    childNodes[13]: Element[410,430] name="text" name[411,415] content[416,423] startTag[410,416] endTag[423,430]
      childNodes: Text[416,423] value="z:label"
    childNodes[14]: Text[430,431] value="\n"
```

## prints {"mode":"beautify"}: code

```
<svg
  xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink"
  xmlns:x="urn:x" xmlns:y="urn:y" xmlns:z="urn:z"
>
	<linearGradient id="a"><stop stop-color="#a8c4cc"/></linearGradient>
	<linearGradient id="b" xlink:href="#a" x:note="1" y:note="2" z:note="3"/>
	<path id="p" d="M0 0h10v10z"/>
	<rect width="150" height="150" fill="url(#b)" data-note="x:y"/>
	<use xlink:href="#p"/>
	<y:data/>
	<text>z:label</text>
</svg>
```

## prints {"mode":"minify","sortAttributes":true,"removeUnusedSvgNamespaces":true,"collapseWhitespace":true,"shortenSvgColors":true,"removeEmptyElements":true,"cleanupSvgStructure":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg" xmlns:x="urn:x" xmlns:xlink="http://www.w3.org/1999/xlink" xmlns:y="urn:y" xmlns:z="urn:z"><path d="M0 0h10v10z" id="p"/><rect data-note="x:y" fill="#a8c4cc" height="150" width="150"/><use xlink:href="#p"/><y:data/><text>z:label</text></svg>
```

## prints {"mode":"minify","collapseWhitespace":false,"cleanupSvgStructure":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" xmlns:x="urn:x" xmlns:y="urn:y" xmlns:z="urn:z">
	
	
	<path id="p" d="M0 0h10v10z"/>
	<rect width="150" height="150" fill="#a8c4cc" data-note="x:y"/>
	<use xlink:href="#p"/>
	<y:data/>
	<text>z:label</text>
</svg>
```

## prints {"mode":"minify","sortAttributes":true,"removeUnusedSvgNamespaces":true,"collapseWhitespace":true,"shortenSvgColors":true,"cleanupSvgStructure":true,"renderEmbeddedSource":"builtin"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" xmlns:x="urn:x" xmlns:xlink="http://www.w3.org/1999/xlink" xmlns:y="urn:y" xmlns:z="urn:z"><path d="M0 0h10v10z" id="p"/><rect data-note="x:y" fill="#a8c4cc" height="150" width="150"/><use xlink:href="#p"/><y:data/><text>z:label</text></svg>
```

## prints {"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" xmlns:x="urn:x" xmlns:y="urn:y" xmlns:z="urn:z">
	<linearGradient id="a"><stop stop-color="#a8c4cc"/></linearGradient>
	<linearGradient id="b" xlink:href="#a" x:note="1" y:note="2" z:note="3"/>
	<path id="p" d="M0 0h10v10z"/>
	<rect width="150" height="150" fill="url(#b)" data-note="x:y"/>
	<use xlink:href="#p"/>
	<y:data/>
	<text>z:label</text>
</svg>
```

## prints {"mode":"copy"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" xmlns:x="urn:x" xmlns:y="urn:y" xmlns:z="urn:z">
	<linearGradient id="a"><stop stop-color="#a8c4cc"/></linearGradient>
	<linearGradient id="b" xlink:href="#a" x:note="1" y:note="2" z:note="3"/>
	<path id="p" d="M0 0h10v10z"/>
	<rect width="150" height="150" fill="url(#b)" data-note="x:y"/>
	<use xlink:href="#p"/>
	<y:data/>
	<text>z:label</text>
</svg>

```
