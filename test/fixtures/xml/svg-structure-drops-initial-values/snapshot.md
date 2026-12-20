## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" attr[40,47|49,77|48,49|77,78]" open[0,79|1,4] text[79,81] attr[87,92|94,95|93,94|95,96]" attr[97,103|105,106|104,105|106,107]" attr[108,112|114,118|113,114|118,119]" attr[120,132|134,135|133,134|135,136]" attr[137,143|145,149|144,145|149,150]" attr[151,163|165,168|164,165|168,169]" attr[170,184|186,190|185,186|190,191]" attr[192,202|204,211|203,204|211,212]" attr[213,224|226,229|225,226|229,230]" open[81,232|82,86|230,231]/ text[232,234] attr[237,241|243,246|242,243|246,247]" open[234,248|235,236] open[248,251|249,250] attr[257,262|264,265|263,264|265,266]" attr[267,273|275,276|274,275|276,277]" attr[278,282|284,289|283,284|289,290]" open[251,292|252,256|290,291]/ close[292,296|294,295] attr[302,307|309,310|308,309|310,311]" attr[312,318|320,321|319,320|321,322]" open[296,324|297,301|322,323]/ close[324,328|326,327] text[328,330] attr[333,335|337,341|336,337|341,342]" open[330,343|331,332] attr[349,354|356,357|355,356|357,358]" attr[359,365|367,368|366,367|368,369]" attr[370,374|376,383|375,376|383,384]" open[343,386|344,348|384,385]/ close[386,390|388,389] text[390,392] attr[395,400|402,417|401,402|417,418]" open[392,419|393,394] attr[425,430|432,433|431,432|433,434]" attr[435,441|443,444|442,443|444,445]" attr[446,452|454,458|453,454|458,459]" open[419,461|420,424|459,460]/ attr[467,472|474,475|473,474|475,476]" attr[477,483|485,486|484,485|486,487]" open[461,489|462,466|487,488]/ close[489,493|491,492] text[493,495] attr[501,506|508,509|507,508|509,510]" attr[511,517|519,520|518,519|520,521]" attr[522,526|528,532|527,528|532,533]" attr[534,539|541,554|540,541|554,555]" open[495,557|496,500|555,556]/ text[557,559] attr[564,568|570,575|569,570|575,576]" attr[577,581|583,586|582,583|586,587]" open[559,589|560,563|587,588]/ text[589,591] attr[606,611|613,614|612,613|614,615]" attr[616,622|624,625|623,624|625,626]" open[591,627|592,605] attr[634,638|640,644|639,640|644,645]" open[627,647|628,633|645,646]/ close[647,663|649,662] text[663,664] close[664,670|666,669] text[670,671] end=671
```

## parses: tree

```
Document[0,671]
  childNodes: Element[0,670] name="svg" name[1,4] content[79,664] startTag[0,79] endTag[664,670]
    attributes[0]: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    attributes[1]: Attribute[40,78] name="xmlns:h" value="http://www.w3.org/1999/xhtml" name[40,47] value[49,77]
    childNodes[0]: Text[79,81] value="\n\t"
    childNodes[1]: Element[81,232] name="rect" selfClosing name[82,86] content[232,232] startTag[81,232]
      attributes[0]: Attribute[87,96] name="width" value="1" name[87,92] value[94,95]
      attributes[1]: Attribute[97,107] name="height" value="1" name[97,103] value[105,106]
      attributes[2]: Attribute[108,119] name="fill" value="#000" name[108,112] value[114,118]
      attributes[3]: Attribute[120,136] name="fill-opacity" value="1" name[120,132] value[134,135]
      attributes[4]: Attribute[137,150] name="stroke" value="none" name[137,143] value[145,149]
      attributes[5]: Attribute[151,169] name="stroke-width" value="1.0" name[151,163] value[165,168]
      attributes[6]: Attribute[170,191] name="stroke-linecap" value="butt" name[170,184] value[186,190]
      attributes[7]: Attribute[192,212] name="visibility" value="visible" name[192,202] value[204,211]
      attributes[8]: Attribute[213,230] name="font-weight" value="400" name[213,224] value[226,229]
    childNodes[2]: Text[232,234] value="\n\t"
    childNodes[3]: Element[234,328] name="g" name[235,236] content[248,324] startTag[234,248] endTag[324,328]
      attributes: Attribute[237,247] name="fill" value="red" name[237,241] value[243,246]
      childNodes[0]: Element[248,296] name="g" name[249,250] content[251,292] startTag[248,251] endTag[292,296]
        childNodes: Element[251,292] name="rect" selfClosing name[252,256] content[292,292] startTag[251,292]
          attributes[0]: Attribute[257,266] name="width" value="1" name[257,262] value[264,265]
          attributes[1]: Attribute[267,277] name="height" value="1" name[267,273] value[275,276]
          attributes[2]: Attribute[278,290] name="fill" value="black" name[278,282] value[284,289]
      childNodes[1]: Element[296,324] name="rect" selfClosing name[297,301] content[324,324] startTag[296,324]
        attributes[0]: Attribute[302,311] name="width" value="1" name[302,307] value[309,310]
        attributes[1]: Attribute[312,322] name="height" value="1" name[312,318] value[320,321]
    childNodes[4]: Text[328,330] value="\n\t"
    childNodes[5]: Element[330,390] name="g" name[331,332] content[343,386] startTag[330,343] endTag[386,390]
      attributes: Attribute[333,342] name="id" value="lent" name[333,335] value[337,341]
      childNodes: Element[343,386] name="rect" selfClosing name[344,348] content[386,386] startTag[343,386]
        attributes[0]: Attribute[349,358] name="width" value="1" name[349,354] value[356,357]
        attributes[1]: Attribute[359,369] name="height" value="1" name[359,365] value[367,368]
        attributes[2]: Attribute[370,384] name="fill" value="#000000" name[370,374] value[376,383]
    childNodes[6]: Text[390,392] value="\n\t"
    childNodes[7]: Element[392,493] name="g" name[393,394] content[419,489] startTag[392,419] endTag[489,493]
      attributes: Attribute[395,418] name="style" value="stroke:var(--x)" name[395,400] value[402,417]
      childNodes[0]: Element[419,461] name="rect" selfClosing name[420,424] content[461,461] startTag[419,461]
        attributes[0]: Attribute[425,434] name="width" value="1" name[425,430] value[432,433]
        attributes[1]: Attribute[435,445] name="height" value="1" name[435,441] value[443,444]
        attributes[2]: Attribute[446,459] name="stroke" value="none" name[446,452] value[454,458]
      childNodes[1]: Element[461,489] name="rect" selfClosing name[462,466] content[489,489] startTag[461,489]
        attributes[0]: Attribute[467,476] name="width" value="2" name[467,472] value[474,475]
        attributes[1]: Attribute[477,487] name="height" value="1" name[477,483] value[485,486]
    childNodes[8]: Text[493,495] value="\n\t"
    childNodes[9]: Element[495,557] name="rect" selfClosing name[496,500] content[557,557] startTag[495,557]
      attributes[0]: Attribute[501,510] name="width" value="1" name[501,506] value[508,509]
      attributes[1]: Attribute[511,521] name="height" value="1" name[511,517] value[519,520]
      attributes[2]: Attribute[522,533] name="fill" value="#000" name[522,526] value[528,532]
      attributes[3]: Attribute[534,555] name="style" value="fill:var(--y)" name[534,539] value[541,554]
    childNodes[10]: Text[557,559] value="\n\t"
    childNodes[11]: Element[559,589] name="use" selfClosing name[560,563] content[589,589] startTag[559,589]
      attributes[0]: Attribute[564,576] name="href" value="#lent" name[564,568] value[570,575]
      attributes[1]: Attribute[577,587] name="fill" value="red" name[577,581] value[583,586]
    childNodes[12]: Text[589,591] value="\n\t"
    childNodes[13]: Element[591,663] name="foreignObject" name[592,605] content[627,647] startTag[591,627] endTag[647,663]
      attributes[0]: Attribute[606,615] name="width" value="1" name[606,611] value[613,614]
      attributes[1]: Attribute[616,626] name="height" value="1" name[616,622] value[624,625]
      childNodes: Element[627,647] name="h:div" selfClosing name[628,633] content[647,647] startTag[627,647]
        attributes: Attribute[634,645] name="fill" value="#000" name[634,638] value[640,644]
    childNodes[14]: Text[663,664] value="\n"
```

## prints {"mode":"beautify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" xmlns:h="http://www.w3.org/1999/xhtml">
	<rect
  width="1" height="1" fill="#000" fill-opacity="1" stroke="none"
  stroke-width="1.0" stroke-linecap="butt" visibility="visible"
  font-weight="400"
/>
	<g fill="red"><g><rect width="1" height="1" fill="black"/></g><rect width="1" height="1"/></g>
	<g id="lent"><rect width="1" height="1" fill="#000000"/></g>
	<g style="stroke:var(--x)"><rect width="1" height="1" stroke="none"/><rect width="2" height="1"/></g>
	<rect width="1" height="1" fill="#000" style="fill:var(--y)"/>
	<use href="#lent" fill="red"/>
	<foreignObject width="1" height="1"><h:div fill="#000"/></foreignObject>
</svg>
```

## prints {"mode":"minify","collapseWhitespace":true,"cleanupSvgStructure":true,"shortenSvgNumbers":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg" xmlns:h="http://www.w3.org/1999/xhtml"><rect width="1" height="1"/><g fill="red"><rect width="1" height="1" fill="black"/><rect width="1" height="1"/></g><g id="lent"><rect width="1" height="1" fill="#000000"/></g><g style="stroke:var(--x)"><rect width="1" height="1" stroke="none"/><rect width="2" height="1"/></g><rect width="1" height="1" fill="#000" style="fill:var(--y)"/><use href="#lent" fill="red"/><foreignObject width="1" height="1"><h:div fill="#000"/></foreignObject></svg>
```

## prints {"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" xmlns:h="http://www.w3.org/1999/xhtml">
	<rect width="1" height="1" fill="#000" fill-opacity="1" stroke="none" stroke-width="1.0" stroke-linecap="butt" visibility="visible" font-weight="400"/>
	<g fill="red"><g><rect width="1" height="1" fill="black"/></g><rect width="1" height="1"/></g>
	<g id="lent"><rect width="1" height="1" fill="#000000"/></g>
	<g style="stroke:var(--x)"><rect width="1" height="1" stroke="none"/><rect width="2" height="1"/></g>
	<rect width="1" height="1" fill="#000" style="fill:var(--y)"/>
	<use href="#lent" fill="red"/>
	<foreignObject width="1" height="1"><h:div fill="#000"/></foreignObject>
</svg>
```

## prints {"mode":"copy"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" xmlns:h="http://www.w3.org/1999/xhtml">
	<rect width="1" height="1" fill="#000" fill-opacity="1" stroke="none" stroke-width="1.0" stroke-linecap="butt" visibility="visible" font-weight="400"/>
	<g fill="red"><g><rect width="1" height="1" fill="black"/></g><rect width="1" height="1"/></g>
	<g id="lent"><rect width="1" height="1" fill="#000000"/></g>
	<g style="stroke:var(--x)"><rect width="1" height="1" stroke="none"/><rect width="2" height="1"/></g>
	<rect width="1" height="1" fill="#000" style="fill:var(--y)"/>
	<use href="#lent" fill="red"/>
	<foreignObject width="1" height="1"><h:div fill="#000"/></foreignObject>
</svg>

```
