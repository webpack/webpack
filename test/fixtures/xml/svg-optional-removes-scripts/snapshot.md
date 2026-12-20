## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" attr[40,47|49,77|48,49|77,78]" attr[79,86|88,93|87,88|93,94]" attr[95,101|103,109|102,103|109,110]" open[0,111|1,4] text[111,113] open[113,121|114,120] text[121,139] close[139,148|141,147] text[148,150] open[150,160|151,159] text[160,168] close[168,179|170,178] text[179,181] open[181,191|182,190] text[191,195] close[195,206|197,205] text[206,208] attr[211,215|217,242|216,217|242,243]" open[208,244|209,210] attr[250,255|257,258|256,257|258,259]" attr[260,266|268,269|267,268|269,270]" attr[271,278|280,284|279,280|284,285]" open[244,287|245,249|285,286]/ close[287,291|289,290] text[291,293] attr[296,300|302,311|301,302|311,312]" open[293,313|294,295] attr[319,324|326,327|325,326|327,328]" attr[329,335|337,338|336,337|338,339]" attr[340,349|351,355|350,351|355,356]" open[313,358|314,318|356,357]/ close[358,362|360,361] text[362,364] attr[379,384|386,388|385,386|388,389]" attr[390,396|398,400|397,398|400,401]" open[364,402|365,378] attr[412,418|420,440|419,420|440,441]" open[402,443|403,411|441,442]/ attr[451,457|459,475|458,459|475,476]" open[443,478|444,450|476,477]/ close[478,494|480,493] text[494,495] close[495,501|497,500] text[501,502] end=502
```

## parses: tree

```
Document[0,502]
  childNodes: Element[0,501] name="svg" name[1,4] content[111,495] startTag[0,111] endTag[495,501]
    attributes[0]: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    attributes[1]: Attribute[40,78] name="xmlns:h" value="http://www.w3.org/1999/xhtml" name[40,47] value[49,77]
    attributes[2]: Attribute[79,94] name="xmlns:x" value="urn:x" name[79,86] value[88,93]
    attributes[3]: Attribute[95,110] name="onload" value="init()" name[95,101] value[103,109]
    childNodes[0]: Text[111,113] value="\n\t"
    childNodes[1]: Element[113,148] name="script" name[114,120] content[121,139] startTag[113,121] endTag[139,148]
      childNodes: Text[121,139] value="function init() {}"
    childNodes[2]: Text[148,150] value="\n\t"
    childNodes[3]: Element[150,179] name="h:script" name[151,159] content[160,168] startTag[150,160] endTag[168,179]
      childNodes: Text[160,168] value="alert(1)"
    childNodes[4]: Text[179,181] value="\n\t"
    childNodes[5]: Element[181,206] name="x:script" name[182,190] content[191,195] startTag[181,191] endTag[195,206]
      childNodes: Text[191,195] value="kept"
    childNodes[6]: Text[206,208] value="\n\t"
    childNodes[7]: Element[208,291] name="a" name[209,210] content[244,287] startTag[208,244] endTag[287,291]
      attributes: Attribute[211,243] name="href" value=" java\nscript:alert(1)" name[211,215] value[217,242]
      childNodes: Element[244,287] name="rect" selfClosing name[245,249] content[287,287] startTag[244,287]
        attributes[0]: Attribute[250,259] name="width" value="1" name[250,255] value[257,258]
        attributes[1]: Attribute[260,270] name="height" value="1" name[260,266] value[268,269]
        attributes[2]: Attribute[271,285] name="onclick" value="go()" name[271,278] value[280,284]
    childNodes[8]: Text[291,293] value="\n\t"
    childNodes[9]: Element[293,362] name="a" name[294,295] content[313,358] startTag[293,313] endTag[358,362]
      attributes: Attribute[296,312] name="href" value="page.html" name[296,300] value[302,311]
      childNodes: Element[313,358] name="rect" selfClosing name[314,318] content[358,358] startTag[313,358]
        attributes[0]: Attribute[319,328] name="width" value="1" name[319,324] value[326,327]
        attributes[1]: Attribute[329,339] name="height" value="1" name[329,335] value[337,338]
        attributes[2]: Attribute[340,356] name="x:onclick" value="kept" name[340,349] value[351,355]
    childNodes[10]: Text[362,364] value="\n\t"
    childNodes[11]: Element[364,494] name="foreignObject" name[365,378] content[402,478] startTag[364,402] endTag[478,494]
      attributes[0]: Attribute[379,389] name="width" value="10" name[379,384] value[386,388]
      attributes[1]: Attribute[390,401] name="height" value="10" name[390,396] value[398,400]
      childNodes[0]: Element[402,443] name="h:iframe" selfClosing name[403,411] content[443,443] startTag[402,443]
        attributes: Attribute[412,441] name="srcdoc" value="<b>x</b>" name[412,418] value[420,440]
      childNodes[1]: Element[443,478] name="h:form" selfClosing name[444,450] content[478,478] startTag[443,478]
        attributes: Attribute[451,476] name="action" value="JavaScript:run()" name[451,457] value[459,475]
    childNodes[12]: Text[494,495] value="\n"
```

## prints {"mode":"beautify"}: code

```
<svg
  xmlns="http://www.w3.org/2000/svg" xmlns:h="http://www.w3.org/1999/xhtml"
  xmlns:x="urn:x" onload="init()"
>
	<script>function init() {}</script>
	<h:script>alert(1)</h:script>
	<x:script>kept</x:script>
	<a href=" java&#10;script:alert(1)"><rect width="1" height="1" onclick="go()"/></a>
	<a href="page.html"><rect width="1" height="1" x:onclick="kept"/></a>
	<foreignObject width="10" height="10"><h:iframe srcdoc="&lt;b&gt;x&lt;/b&gt;"/><h:form action="JavaScript:run()"/></foreignObject>
</svg>
```

## prints {"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" xmlns:h="http://www.w3.org/1999/xhtml" xmlns:x="urn:x" onload="init()">
	<script>function init() {}</script>
	<h:script>alert(1)</h:script>
	<x:script>kept</x:script>
	<a href=" java&#10;script:alert(1)"><rect width="1" height="1" onclick="go()"/></a>
	<a href="page.html"><rect width="1" height="1" x:onclick="kept"/></a>
	<foreignObject width="10" height="10"><h:iframe srcdoc="&lt;b>x&lt;/b>"/><h:form action="JavaScript:run()"/></foreignObject>
</svg>
```

## prints {"mode":"minify","collapseWhitespace":true,"removeSvgScripts":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg" xmlns:h="http://www.w3.org/1999/xhtml" xmlns:x="urn:x"><x:script>kept</x:script><a><rect width="1" height="1"/></a><a href="page.html"><rect width="1" height="1" x:onclick="kept"/></a><foreignObject width="10" height="10"><h:iframe/><h:form/></foreignObject></svg>
```

## prints {"mode":"copy"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" xmlns:h="http://www.w3.org/1999/xhtml" xmlns:x="urn:x" onload="init()">
	<script>function init() {}</script>
	<h:script>alert(1)</h:script>
	<x:script>kept</x:script>
	<a href=" java&#10;script:alert(1)"><rect width="1" height="1" onclick="go()"/></a>
	<a href="page.html"><rect width="1" height="1" x:onclick="kept"/></a>
	<foreignObject width="10" height="10"><h:iframe srcdoc="&lt;b&gt;x&lt;/b&gt;"/><h:form action="JavaScript:run()"/></foreignObject>
</svg>

```
