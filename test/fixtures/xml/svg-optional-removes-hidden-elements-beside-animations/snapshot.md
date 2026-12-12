## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" open[0,40|1,4] text[40,42] open[42,45|43,44] attr[53,54|56,57|55,56|57,58]" open[45,60|46,52|58,59]/ close[60,64|62,63] text[64,66] attr[74,76|78,80|77,78|80,81]" attr[82,84|86,87|85,86|87,88]" attr[89,90|92,93|91,92|93,94]" open[66,95|67,73] text[95,98] attr[107,120|122,123|121,122|123,124]" attr[125,131|133,138|132,133|138,139]" attr[140,143|145,147|144,145|147,148]" attr[149,160|162,172|161,162|172,173]" open[98,175|99,106|173,174]/ text[175,177] close[177,186|179,185] text[186,188] attr[191,195|197,201|196,197|201,202]" open[188,203|189,190] text[203,206] attr[215,228|230,234|229,230|234,235]" attr[236,238|240,243|239,240|243,244]" attr[245,248|250,252|249,250|252,253]" open[206,255|207,214|253,254]/ text[255,258] attr[264,269|271,272|270,271|272,273]" attr[274,280|282,283|281,282|283,284]" open[258,286|259,263|284,285]/ text[286,288] close[288,292|290,291] text[292,294] attr[300,302|304,310|303,304|310,311]" attr[312,317|319,320|318,319|320,321]" attr[322,328|330,331|329,330|331,332]" open[294,334|295,299|332,333]/ text[334,336] attr[341,345|347,354|346,347|354,355]" attr[356,369|371,376|370,371|376,377]" attr[378,380|382,383|381,382|383,384]" open[336,386|337,340|384,385]/ text[386,388] attr[391,393|395,400|394,395|400,401]" open[388,402|389,390] attr[408,409|411,411|410,411|411,412]" open[402,413|403,407] attr[422,435|437,438|436,437|438,439]" attr[440,442|444,450|443,444|450,451]" attr[452,455|457,459|456,457|459,460]" open[413,462|414,421|460,461]/ close[462,469|464,468] close[469,473|471,472] text[473,475] attr[480,484|486,492|485,486|492,493]" open[475,495|476,479|493,494]/ text[495,497] attr[503,504|506,506|505,506|506,507]" open[497,509|498,502|507,508]/ text[509,510] close[510,516|512,515] text[516,517] end=517
```

## parses: tree

```
Document[0,517]
  childNodes: Element[0,516] name="svg" name[1,4] content[40,510] startTag[0,40] endTag[510,516]
    attributes: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    childNodes[0]: Text[40,42] value="\n\t"
    childNodes[1]: Element[42,64] name="g" name[43,44] content[45,60] startTag[42,45] endTag[60,64]
      childNodes: Element[45,60] name="circle" selfClosing name[46,52] content[60,60] startTag[45,60]
        attributes: Attribute[53,58] name="r" value="0" name[53,54] value[56,57]
    childNodes[2]: Text[64,66] value="\n\t"
    childNodes[3]: Element[66,186] name="circle" name[67,73] content[95,177] startTag[66,95] endTag[177,186]
      attributes[0]: Attribute[74,81] name="cx" value="16" name[74,76] value[78,80]
      attributes[1]: Attribute[82,88] name="cy" value="3" name[82,84] value[86,87]
      attributes[2]: Attribute[89,94] name="r" value="0" name[89,90] value[92,93]
      childNodes[0]: Text[95,98] value="\n\t\t"
      childNodes[1]: Element[98,175] name="animate" selfClosing name[99,106] content[175,175] startTag[98,175]
        attributes[0]: Attribute[107,124] name="attributeName" value="r" name[107,120] value[122,123]
        attributes[1]: Attribute[125,139] name="values" value="0;3;0" name[125,131] value[133,138]
        attributes[2]: Attribute[140,148] name="dur" value="1s" name[140,143] value[145,147]
        attributes[3]: Attribute[149,173] name="repeatCount" value="indefinite" name[149,160] value[162,172]
      childNodes[2]: Text[175,177] value="\n\t"
    childNodes[4]: Text[186,188] value="\n\t"
    childNodes[5]: Element[188,292] name="g" name[189,190] content[203,288] startTag[188,203] endTag[288,292]
      attributes: Attribute[191,202] name="fill" value="none" name[191,195] value[197,201]
      childNodes[0]: Text[203,206] value="\n\t\t"
      childNodes[1]: Element[206,255] name="animate" selfClosing name[207,214] content[255,255] startTag[206,255]
        attributes[0]: Attribute[215,235] name="attributeName" value="fill" name[215,228] value[230,234]
        attributes[1]: Attribute[236,244] name="to" value="red" name[236,238] value[240,243]
        attributes[2]: Attribute[245,253] name="dur" value="1s" name[245,248] value[250,252]
      childNodes[2]: Text[255,258] value="\n\t\t"
      childNodes[3]: Element[258,286] name="rect" selfClosing name[259,263] content[286,286] startTag[258,286]
        attributes[0]: Attribute[264,273] name="width" value="1" name[264,269] value[271,272]
        attributes[1]: Attribute[274,284] name="height" value="1" name[274,280] value[282,283]
      childNodes[4]: Text[286,288] value="\n\t"
    childNodes[6]: Text[292,294] value="\n\t"
    childNodes[7]: Element[294,334] name="rect" selfClosing name[295,299] content[334,334] startTag[294,334]
      attributes[0]: Attribute[300,311] name="id" value="target" name[300,302] value[304,310]
      attributes[1]: Attribute[312,321] name="width" value="0" name[312,317] value[319,320]
      attributes[2]: Attribute[322,332] name="height" value="1" name[322,328] value[330,331]
    childNodes[8]: Text[334,336] value="\n\t"
    childNodes[9]: Element[336,386] name="set" selfClosing name[337,340] content[386,386] startTag[336,386]
      attributes[0]: Attribute[341,355] name="href" value="#target" name[341,345] value[347,354]
      attributes[1]: Attribute[356,377] name="attributeName" value="width" name[356,369] value[371,376]
      attributes[2]: Attribute[378,384] name="to" value="1" name[378,380] value[382,383]
    childNodes[10]: Text[386,388] value="\n\t"
    childNodes[11]: Element[388,473] name="g" name[389,390] content[402,469] startTag[388,402] endTag[469,473]
      attributes: Attribute[391,401] name="id" value="empty" name[391,393] value[395,400]
      childNodes: Element[402,469] name="path" name[403,407] content[413,462] startTag[402,413] endTag[462,469]
        attributes: Attribute[408,412] name="d" name[408,409] value[411,411]
        childNodes: Element[413,462] name="animate" selfClosing name[414,421] content[462,462] startTag[413,462]
          attributes[0]: Attribute[422,439] name="attributeName" value="d" name[422,435] value[437,438]
          attributes[1]: Attribute[440,451] name="to" value="M0 0h1" name[440,442] value[444,450]
          attributes[2]: Attribute[452,460] name="dur" value="1s" name[452,455] value[457,459]
    childNodes[12]: Text[473,475] value="\n\t"
    childNodes[13]: Element[475,495] name="use" selfClosing name[476,479] content[495,495] startTag[475,495]
      attributes: Attribute[480,493] name="href" value="#empty" name[480,484] value[486,492]
    childNodes[14]: Text[495,497] value="\n\t"
    childNodes[15]: Element[497,509] name="path" selfClosing name[498,502] content[509,509] startTag[497,509]
      attributes: Attribute[503,507] name="d" name[503,504] value[506,506]
    childNodes[16]: Text[509,510] value="\n"
```

## prints {"mode":"beautify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
	<g><circle r="0"/></g>
	<circle cx="16" cy="3" r="0">
		<animate attributeName="r" values="0;3;0" dur="1s" repeatCount="indefinite"/>
	</circle>
	<g fill="none">
		<animate attributeName="fill" to="red" dur="1s"/>
		<rect width="1" height="1"/>
	</g>
	<rect id="target" width="0" height="1"/>
	<set href="#target" attributeName="width" to="1"/>
	<g id="empty"><path d=""><animate attributeName="d" to="M0 0h1" dur="1s"/></path></g>
	<use href="#empty"/>
	<path d=""/>
</svg>
```

## prints {"mode":"minify","collapseWhitespace":true,"removeHiddenSvgElements":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><g/><circle cx="16" cy="3" r="0">
		<animate attributeName="r" values="0;3;0" dur="1s" repeatCount="indefinite"/>
	</circle><g fill="none"><animate attributeName="fill" to="red" dur="1s"/><rect width="1" height="1"/></g><rect id="target" width="0" height="1"/><set href="#target" attributeName="width" to="1"/><g id="empty"><path d=""><animate attributeName="d" to="M0 0h1" dur="1s"/></path></g><use href="#empty"/></svg>
```

## prints {"mode":"copy"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
	<g><circle r="0"/></g>
	<circle cx="16" cy="3" r="0">
		<animate attributeName="r" values="0;3;0" dur="1s" repeatCount="indefinite"/>
	</circle>
	<g fill="none">
		<animate attributeName="fill" to="red" dur="1s"/>
		<rect width="1" height="1"/>
	</g>
	<rect id="target" width="0" height="1"/>
	<set href="#target" attributeName="width" to="1"/>
	<g id="empty"><path d=""><animate attributeName="d" to="M0 0h1" dur="1s"/></path></g>
	<use href="#empty"/>
	<path d=""/>
</svg>

```
