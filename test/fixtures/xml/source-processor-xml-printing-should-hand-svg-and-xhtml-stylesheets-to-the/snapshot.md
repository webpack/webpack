## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" attr[40,47|49,77|48,49|77,78]" open[0,79|1,4] text[79,80] attr[87,91|93,101|92,93|101,102]" open[80,103|81,86] comment[103,202|112,199|103,112]<![CDATA[ close[202,210|204,209] text[210,211] attr[217,222|224,254|223,224|254,255]" open[211,257|212,216|255,256]/ text[257,258] open[258,267|259,266] text[267,285] close[285,295|287,294] text[295,296] open[296,311|297,310] attr[316,321|323,334|322,323|334,335]" open[311,336|312,315] text[336,337] close[337,343|339,342] close[343,359|345,358] text[359,360] attr[369,376|378,389|377,378|389,390]" open[360,391|361,368] text[391,405] close[405,415|407,414] text[415,416] attr[419,424|426,437|425,426|437,438]" attr[439,444|446,457|445,446|457,458]" open[416,459|417,418] open[459,466|460,465] text[466,479] close[479,487|481,486] close[487,491|489,490] text[491,492] open[492,499|493,498] text[499,510] comment[510,524|514,521|510,514]<!-- close[524,532|526,531] text[532,533] attr[540,544|546,555|545,546|555,556]" open[533,557|534,539] text[557,581] close[581,589|583,588] text[589,590] attr[597,601|603,613|602,603|613,614]" open[590,615|591,596] text[615,626] close[626,634|628,633] text[634,635] close[635,641|637,640] end=641
```

## parses: tree

```
Document[0,641]
  childNodes: Element[0,641] name="svg" name[1,4] content[79,635] startTag[0,79] endTag[635,641]
    attributes[0]: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    attributes[1]: Attribute[40,78] name="xmlns:h" value="http://www.w3.org/1999/xhtml" name[40,47] value[49,77]
    childNodes[0]: Text[79,80] value="\n"
    childNodes[1]: Element[80,210] name="style" name[81,86] content[103,202] startTag[80,103] endTag[202,210]
      attributes: Attribute[87,102] name="type" value="text/css" name[87,91] value[93,101]
      childNodes: Text[103,202] value="\n\t.a  { fill : #FFFFFF ; }\n\ttext > tspan { stroke: red }\n\ta[href=\"x&y\"] { fill: blue }\n"
    childNodes[2]: Text[210,211] value="\n"
    childNodes[3]: Element[211,257] name="rect" selfClosing name[212,216] content[257,257] startTag[211,257]
      attributes: Attribute[217,255] name="style" value="fill: #ff0000 ;  stroke : none" name[217,222] value[224,254]
    childNodes[4]: Text[257,258] value="\n"
    childNodes[5]: Element[258,295] name="h:style" name[259,266] content[267,285] startTag[258,267] endTag[285,295]
      childNodes: Text[267,285] value="p  { color : red }"
    childNodes[6]: Text[295,296] value="\n"
    childNodes[7]: Element[296,359] name="foreignObject" name[297,310] content[311,343] startTag[296,311] endTag[343,359]
      childNodes: Element[311,343] name="h:p" name[312,315] content[336,337] startTag[311,336] endTag[337,343]
        attributes: Attribute[316,335] name="style" value="color : red" name[316,321] value[323,334]
        childNodes: Text[336,337] value="x"
    childNodes[8]: Text[359,360] value="\n"
    childNodes[9]: Element[360,415] name="x:style" name[361,368] content[391,405] startTag[360,391] endTag[405,415]
      attributes: Attribute[369,390] name="xmlns:x" value="urn:not-css" name[369,376] value[378,389]
      childNodes: Text[391,405] value="keep  { this }"
    childNodes[10]: Text[415,416] value="\n"
    childNodes[11]: Element[416,491] name="g" name[417,418] content[459,487] startTag[416,459] endTag[487,491]
      attributes[0]: Attribute[419,438] name="xmlns" value="urn:not-css" name[419,424] value[426,437]
      attributes[1]: Attribute[439,458] name="style" value="keep : this" name[439,444] value[446,457]
      childNodes: Element[459,487] name="style" name[460,465] content[466,479] startTag[459,466] endTag[479,487]
        childNodes: Text[466,479] value="keep { this }"
    childNodes[12]: Text[491,492] value="\n"
    childNodes[13]: Element[492,532] name="style" name[493,498] content[499,524] startTag[492,499] endTag[524,532]
      childNodes[0]: Text[499,510] value="a { b : c }"
      childNodes[1]: Comment[510,524] value=" split "
    childNodes[14]: Text[532,533] value="\n"
    childNodes[15]: Element[533,589] name="style" name[534,539] content[557,581] startTag[533,557] endTag[581,589]
      attributes: Attribute[540,556] name="type" value="text/less" name[540,544] value[546,555]
      childNodes: Text[557,581] value="@c: red; .b { fill: @c }"
    childNodes[16]: Text[589,590] value="\n"
    childNodes[17]: Element[590,634] name="style" name[591,596] content[615,626] startTag[590,615] endTag[626,634]
      attributes: Attribute[597,614] name="type" value=" TEXT/CSS " name[597,601] value[603,613]
      childNodes: Text[615,626] value="b { c : d }"
    childNodes[18]: Text[634,635] value="\n"
```

## prints {"mode":"beautify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" xmlns:h="http://www.w3.org/1999/xhtml">
<style type="text/css"><![CDATA[
	.a  { fill : #FFFFFF ; }
	text > tspan { stroke: red }
	a[href="x&y"] { fill: blue }
]]></style>
<rect style="fill: #ff0000 ;  stroke : none"/>
<h:style>p  { color : red }</h:style>
<foreignObject><h:p style="color : red">x</h:p></foreignObject>
<x:style xmlns:x="urn:not-css">keep  { this }</x:style>
<g xmlns="urn:not-css" style="keep : this"><style>keep { this }</style></g>
<style>a { b : c }<!-- split --></style>
<style type="text/less">@c: red; .b { fill: @c }</style>
<style type=" TEXT/CSS ">b { c : d }</style>
</svg>
```

## prints {"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" xmlns:h="http://www.w3.org/1999/xhtml">
<style type="text/css">
	.a  { fill : #FFFFFF ; }
	text &gt; tspan { stroke: red }
	a[href="x&amp;y"] { fill: blue }
</style>
<rect style="fill: #ff0000 ;  stroke : none"/>
<h:style>p  { color : red }</h:style>
<foreignObject><h:p style="color : red">x</h:p></foreignObject>
<x:style xmlns:x="urn:not-css">keep  { this }</x:style>
<g xmlns="urn:not-css" style="keep : this"><style>keep { this }</style></g>
<style>a { b : c }</style>
<style type="text/less">@c: red; .b { fill: @c }</style>
<style type=" TEXT/CSS ">b { c : d }</style>
</svg>
```

## prints {"mode":"minify","renderEmbeddedSource":"builtin"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" xmlns:h="http://www.w3.org/1999/xhtml">
<style type="text/css"><![CDATA[.a{fill:#fff}text>tspan{stroke:red}a[href="x&y"]{fill:blue}]]></style>
<rect style="fill:red;stroke:none"/>
<h:style>p{color:red}</h:style>
<foreignObject><h:p style="color:red">x</h:p></foreignObject>
<x:style xmlns:x="urn:not-css">keep  { this }</x:style>
<g xmlns="urn:not-css" style="keep : this"><style>keep { this }</style></g>
<style>a{b:c}</style>
<style type="text/less">@c: red; .b { fill: @c }</style>
<style type=" TEXT/CSS ">b{c:d}</style>
</svg>
```

## prints {"mode":"minify","renderEmbeddedSource":"offers"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" xmlns:h="http://www.w3.org/1999/xhtml">
<style type="text/css"><![CDATA[
	.a  { fill : #FFFFFF ; }
	text > tspan { stroke: red }
	a[href="x&y"] { fill: blue }
]]></style>
<rect style="fill: #ff0000 ;  stroke : none"/>
<h:style>p  { color : red }</h:style>
<foreignObject><h:p style="color : red">x</h:p></foreignObject>
<x:style xmlns:x="urn:not-css">keep  { this }</x:style>
<g xmlns="urn:not-css" style="keep : this"><style>keep { this }</style></g>
<style>a { b : c }</style>
<style type="text/less">@c: red; .b { fill: @c }</style>
<style type=" TEXT/CSS ">b { c : d }</style>
</svg>
```

## prints {"mode":"minify","renderEmbeddedSource":"offers"}: offers

```
css/embedded-stylesheet:"\n\t.a  { fill : #FFFFFF ; }\n\ttext > tspan { stroke: red }\n\ta[href=\"x&y\"] { fill: blue }\n" css/block-contents:"fill: #ff0000 ;  stroke : none" css/embedded-stylesheet:"p  { color : red }" css/block-contents:"color : red" css/embedded-stylesheet:"a { b : c }" css/embedded-stylesheet:"b { c : d }"
```
