## tokenizes: tokens

```
comment[0,54|2,52|0,2]<? text[54,55] attr[60,65|67,93|66,67|93,94]" attr[95,104|106,117|105,106|117,118]" attr[119,128|130,141|129,130|141,142]" attr[143,152|154,165|153,154|165,166]" open[55,167|56,59] text[167,169] comment[169,201|173,198|169,173]<!-- text[201,203] open[203,210|204,209] text[210,218] close[218,226|220,225] text[226,228] open[228,234|229,233] text[234,259] close[259,266|261,265] text[266,268] attr[275,277|279,281|278,279|281,282]" attr[283,290|292,296|291,292|296,297]" open[268,299|269,274|297,298]/ text[299,301] attr[308,310|312,315|311,312|315,316]" attr[317,324|326,331|325,326|331,332]" open[301,334|302,307|332,333]/ text[334,336] attr[343,345|347,349|346,347|349,350]" attr[351,358|360,364|359,360|364,365]" attr[366,374|376,379|375,376|379,380]" open[336,382|337,342|380,381]/ text[382,384] attr[395,397|399,403|398,399|403,404]" attr[405,412|414,420|413,414|420,421]" open[384,423|385,394|421,422]/ text[423,425] attr[431,432|434,436|433,434|436,437]" attr[438,439|441,443|440,441|443,444]" open[425,445|426,430] text[445,466] close[466,473|468,472] text[473,474] close[474,480|476,479] text[480,481] end=481
```

## parses: tree

```
Document[0,481]
  childNodes[0]: ProcessingInstruction[0,54] name="xml" value="version=\"1.0\" encoding=\"UTF-8\" standalone=\"no\""
  childNodes[1]: Element[55,480] name="svg" name[56,59] content[167,474] startTag[55,167] endTag[474,480]
    attributes[0]: Attribute[60,94] name="xmlns" value="http://www.w3.org/2000/svg" name[60,65] value[67,93]
    attributes[1]: Attribute[95,118] name="xmlns:foo" value="http://foo/" name[95,104] value[106,117]
    attributes[2]: Attribute[119,142] name="xmlns:bar" value="http://bar/" name[119,128] value[130,141]
    attributes[3]: Attribute[143,166] name="xmlns:baz" value="http://baz/" name[143,152] value[154,165]
    childNodes[0]: Text[167,169] value="\n\t"
    childNodes[1]: Comment[169,201] value=" &lt;Jack &amp; Jill&gt; "
    childNodes[2]: Text[201,203] value="\n\t"
    childNodes[3]: Element[203,226] name="title" name[204,209] content[210,218] startTag[203,210] endTag[218,226]
      childNodes: Text[210,218] value="2 < 5"
    childNodes[4]: Text[226,228] value="\n\t"
    childNodes[5]: Element[228,266] name="desc" name[229,233] content[234,259] startTag[228,234] endTag[259,266]
      childNodes: Text[234,259] value="Peanut Butter & Jelly"
    childNodes[6]: Text[266,268] value="\n\t"
    childNodes[7]: Element[268,299] name="glyph" selfClosing name[269,274] content[299,299] startTag[268,299]
      attributes[0]: Attribute[275,282] name="id" value="lt" name[275,277] value[279,281]
      attributes[1]: Attribute[283,297] name="unicode" value="<" name[283,290] value[292,296]
    childNodes[8]: Text[299,301] value="\n\t"
    childNodes[9]: Element[301,334] name="glyph" selfClosing name[302,307] content[334,334] startTag[301,334]
      attributes[0]: Attribute[308,316] name="id" value="amp" name[308,310] value[312,315]
      attributes[1]: Attribute[317,332] name="unicode" value="&" name[317,324] value[326,331]
    childNodes[10]: Text[334,336] value="\n\t"
    childNodes[11]: Element[336,382] name="glyph" selfClosing name[337,342] content[382,382] startTag[336,382]
      attributes[0]: Attribute[343,350] name="id" value="gt" name[343,345] value[347,349]
      attributes[1]: Attribute[351,365] name="unicode" value=">" name[351,358] value[360,364]
      attributes[2]: Attribute[366,380] name="bar:attr" value="xyz" name[366,374] value[376,379]
    childNodes[12]: Text[382,384] value="\n\t"
    childNodes[13]: Element[384,423] name="baz:glyph" selfClosing name[385,394] content[423,423] startTag[384,423]
      attributes[0]: Attribute[395,404] name="id" value="quot" name[395,397] value[399,403]
      attributes[1]: Attribute[405,421] name="unicode" value="\"" name[405,412] value[414,420]
    childNodes[14]: Text[423,425] value="\n\t"
    childNodes[15]: Element[425,473] name="text" name[426,430] content[445,466] startTag[425,445] endTag[466,473]
      attributes[0]: Attribute[431,437] name="x" value="50" name[431,432] value[434,436]
      attributes[1]: Attribute[438,444] name="y" value="50" name[438,439] value[441,443]
      childNodes: Text[445,466] value="ΉTML & CSS"
    childNodes[16]: Text[473,474] value="\n"
```

## prints {"mode":"beautify"}: code

```
<?xml version="1.0" encoding="UTF-8" standalone="no"?><svg
  xmlns="http://www.w3.org/2000/svg" xmlns:foo="http://foo/"
  xmlns:bar="http://bar/" xmlns:baz="http://baz/"
>
	<!-- &lt;Jack &amp; Jill&gt; -->
	<title>2 &lt; 5</title>
	<desc>Peanut Butter &amp; Jelly</desc>
	<glyph id="lt" unicode="&lt;"/>
	<glyph id="amp" unicode="&amp;"/>
	<glyph id="gt" unicode="&gt;" bar:attr="xyz"/>
	<baz:glyph id="quot" unicode="&quot;"/>
	<text x="50" y="50">&#x389;TML &#x26; CSS</text>
</svg>
```

## prints {"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" xmlns:foo="http://foo/" xmlns:bar="http://bar/" xmlns:baz="http://baz/">
	
	<title>2 &lt; 5</title>
	<desc>Peanut Butter &amp; Jelly</desc>
	<glyph id="lt" unicode="&lt;"/>
	<glyph id="amp" unicode="&amp;"/>
	<glyph id="gt" unicode=">" bar:attr="xyz"/>
	<baz:glyph id="quot" unicode='"'/>
	<text x="50" y="50">ΉTML &amp; CSS</text>
</svg>
```

## prints {"mode":"minify","sortAttributes":true,"removeSvgMetadata":true,"removeSvgEditorData":true,"removeUnusedSvgNamespaces":true,"removeEmptyAttributes":true,"collapseWhitespace":true,"shortenSvgNumbers":true,"shortenSvgColors":true,"shortenSvgPathData":true,"removeEmptyElements":true,"sortSvgSymbols":true,"convertSvgShapes":true,"cleanupSvgStructure":true,"mergeSvgPaths":true,"reuseSvgPaths":true,"sortSvgDefinitions":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg" xmlns:bar="http://bar/" xmlns:baz="http://baz/"><title>2 &lt; 5</title><desc>Peanut Butter &amp; Jelly</desc><glyph id="lt" unicode="&lt;"/><glyph id="amp" unicode="&amp;"/><glyph id="gt" unicode=">" bar:attr="xyz"/><baz:glyph id="quot" unicode='"'/><text x="50" y="50">ΉTML &amp; CSS</text></svg>
```

## prints {"mode":"minify","renderEmbeddedSource":"builtin"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" xmlns:foo="http://foo/" xmlns:bar="http://bar/" xmlns:baz="http://baz/">
	
	<title>2 &lt; 5</title>
	<desc>Peanut Butter &amp; Jelly</desc>
	<glyph id="lt" unicode="&lt;"/>
	<glyph id="amp" unicode="&amp;"/>
	<glyph id="gt" unicode=">" bar:attr="xyz"/>
	<baz:glyph id="quot" unicode='"'/>
	<text x="50" y="50">ΉTML &amp; CSS</text>
</svg>
```

## prints {"mode":"copy"}: code

```
<?xml version="1.0" encoding="UTF-8" standalone="no"?>
<svg xmlns="http://www.w3.org/2000/svg" xmlns:foo="http://foo/" xmlns:bar="http://bar/" xmlns:baz="http://baz/">
	<!-- &lt;Jack &amp; Jill&gt; -->
	<title>2 &lt; 5</title>
	<desc>Peanut Butter &amp; Jelly</desc>
	<glyph id="lt" unicode="&lt;"/>
	<glyph id="amp" unicode="&amp;"/>
	<glyph id="gt" unicode="&gt;" bar:attr="xyz"/>
	<baz:glyph id="quot" unicode="&quot;"/>
	<text x="50" y="50">&#x389;TML &#x26; CSS</text>
</svg>

```
