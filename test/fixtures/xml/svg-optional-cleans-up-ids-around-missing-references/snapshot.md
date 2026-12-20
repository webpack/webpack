## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" open[0,40|1,4] text[40,42] attr[47,51|53,55|52,53|55,56]" attr[57,58|60,62|59,60|62,63]" open[42,65|43,46|63,64]/ attr[71,73|75,76|74,75|76,77]" attr[78,83|85,87|84,85|87,88]" attr[89,95|97,99|96,97|99,100]" open[65,102|66,70|100,101]/ attr[107,111|113,115|112,113|115,116]" attr[117,118|120,122|119,120|122,123]" open[102,125|103,106|123,124]/ text[125,127] attr[143,145|147,148|146,147|148,149]" open[127,151|128,142|149,150]/ open[151,159|152,158] attr[167,171|173,180|172,173|180,181]" open[159,183|160,166|181,182]/ close[183,192|185,191] text[192,194] attr[197,199|201,202|200,201|202,203]" attr[204,213|215,231|214,215|231,232]" open[194,233|195,196] attr[241,242|244,245|243,244|245,246]" open[233,248|234,240|246,247]/ attr[254,259|261,263|260,261|263,264]" attr[265,271|273,275|272,273|275,276]" open[248,278|249,253|276,277]/ close[278,282|280,281] attr[285,292|294,298|293,294|298,299]" open[282,300|283,284] attr[305,309|311,313|310,311|313,314]" open[300,316|301,304|314,315]/ close[316,320|318,319] text[320,322] attr[327,331|333,335|332,333|335,336]" attr[337,344|346,347|345,346|347,348]" open[322,350|323,326|348,349]/ attr[356,358|360,361|359,360|361,362]" attr[363,364|366,372|365,366|372,373]" open[350,375|351,355|373,374]/ text[375,377] attr[383,384|386,392|385,386|392,393]" attr[394,399|401,422|400,401|422,423]" open[377,425|378,382|423,424]/ text[425,426] close[426,432|428,431] text[432,433] end=433
```

## parses: tree

```
Document[0,433]
  childNodes: Element[0,432] name="svg" name[1,4] content[40,426] startTag[0,40] endTag[426,432]
    attributes: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    childNodes[0]: Text[40,42] value="\n\t"
    childNodes[1]: Element[42,65] name="use" selfClosing name[43,46] content[65,65] startTag[42,65]
      attributes[0]: Attribute[47,56] name="href" value="#a" name[47,51] value[53,55]
      attributes[1]: Attribute[57,63] name="y" value="50" name[57,58] value[60,62]
    childNodes[2]: Element[65,102] name="rect" selfClosing name[66,70] content[102,102] startTag[65,102]
      attributes[0]: Attribute[71,77] name="id" value="r" name[71,73] value[75,76]
      attributes[1]: Attribute[78,88] name="width" value="50" name[78,83] value[85,87]
      attributes[2]: Attribute[89,100] name="height" value="50" name[89,95] value[97,99]
    childNodes[3]: Element[102,125] name="use" selfClosing name[103,106] content[125,125] startTag[102,125]
      attributes[0]: Attribute[107,116] name="href" value="#r" name[107,111] value[113,115]
      attributes[1]: Attribute[117,123] name="x" value="50" name[117,118] value[120,122]
    childNodes[4]: Text[125,127] value="\n\t"
    childNodes[5]: Element[127,151] name="linearGradient" selfClosing name[128,142] content[151,151] startTag[127,151]
      attributes: Attribute[143,149] name="id" value="g" name[143,145] value[147,148]
    childNodes[6]: Element[151,192] name="marker" name[152,158] content[159,183] startTag[151,159] endTag[183,192]
      childNodes: Element[159,183] name="circle" selfClosing name[160,166] content[183,183] startTag[159,183]
        attributes: Attribute[167,181] name="fill" value="url(#g)" name[167,171] value[173,180]
    childNodes[7]: Text[192,194] value="\n\t"
    childNodes[8]: Element[194,282] name="g" name[195,196] content[233,278] startTag[194,233] endTag[278,282]
      attributes[0]: Attribute[197,203] name="id" value="p" name[197,199] value[201,202]
      attributes[1]: Attribute[204,232] name="transform" value="translate(10 10)" name[204,213] value[215,231]
      childNodes[0]: Element[233,248] name="circle" selfClosing name[234,240] content[248,248] startTag[233,248]
        attributes: Attribute[241,246] name="r" value="0" name[241,242] value[244,245]
      childNodes[1]: Element[248,278] name="rect" selfClosing name[249,253] content[278,278] startTag[248,278]
        attributes[0]: Attribute[254,264] name="width" value="50" name[254,259] value[261,263]
        attributes[1]: Attribute[265,276] name="height" value="50" name[265,271] value[273,275]
    childNodes[9]: Element[282,320] name="g" name[283,284] content[300,316] startTag[282,300] endTag[316,320]
      attributes: Attribute[285,299] name="display" value="none" name[285,292] value[294,298]
      childNodes: Element[300,316] name="use" selfClosing name[301,304] content[316,316] startTag[300,316]
        attributes: Attribute[305,314] name="href" value="#p" name[305,309] value[311,313]
    childNodes[10]: Text[320,322] value="\n\t"
    childNodes[11]: Element[322,350] name="use" selfClosing name[323,326] content[350,350] startTag[322,350]
      attributes[0]: Attribute[327,336] name="href" value="#q" name[327,331] value[333,335]
      attributes[1]: Attribute[337,348] name="opacity" value="0" name[337,344] value[346,347]
    childNodes[12]: Element[350,375] name="path" selfClosing name[351,355] content[375,375] startTag[350,375]
      attributes[0]: Attribute[356,362] name="id" value="q" name[356,358] value[360,361]
      attributes[1]: Attribute[363,373] name="d" value="M10 10" name[363,364] value[366,372]
    childNodes[13]: Text[375,377] value="\n\t"
    childNodes[14]: Element[377,425] name="path" selfClosing name[378,382] content[425,425] startTag[377,425]
      attributes[0]: Attribute[383,393] name="d" value="M10 10" name[383,384] value[386,392]
      attributes[1]: Attribute[394,423] name="style" value="enable-background:new" name[394,399] value[401,422]
    childNodes[15]: Text[425,426] value="\n"
```

## prints {"mode":"beautify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
	<use href="#a" y="50"/><rect id="r" width="50" height="50"/><use href="#r" x="50"/>
	<linearGradient id="g"/><marker><circle fill="url(#g)"/></marker>
	<g id="p" transform="translate(10 10)"><circle r="0"/><rect width="50" height="50"/></g><g display="none"><use href="#p"/></g>
	<use href="#q" opacity="0"/><path id="q" d="M10 10"/>
	<path d="M10 10" style="enable-background:new"/>
</svg>
```

## prints {"mode":"minify","collapseWhitespace":true,"cleanupSvgIds":true,"removeHiddenSvgElements":true,"cleanupSvgStructure":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><use href="#a" y="50"/><rect id="b" width="50" height="50"/><use href="#b" x="50"/><rect width="50" height="50" transform="translate(10 10)"/></svg>
```

## prints {"mode":"copy"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
	<use href="#a" y="50"/><rect id="r" width="50" height="50"/><use href="#r" x="50"/>
	<linearGradient id="g"/><marker><circle fill="url(#g)"/></marker>
	<g id="p" transform="translate(10 10)"><circle r="0"/><rect width="50" height="50"/></g><g display="none"><use href="#p"/></g>
	<use href="#q" opacity="0"/><path id="q" d="M10 10"/>
	<path d="M10 10" style="enable-background:new"/>
</svg>

```
