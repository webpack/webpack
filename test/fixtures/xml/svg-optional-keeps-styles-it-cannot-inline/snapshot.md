## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" open[0,40|1,4] text[40,42] open[42,49|43,48] text[49,89] close[89,97|91,96] text[97,99] attr[105,110|112,115|111,112|115,116]" open[99,118|100,104|116,117]/ text[118,120] open[120,125|121,124] text[125,128] open[128,135|129,134] text[135,168] close[168,176|170,175] text[176,179] attr[185,190|192,193|191,192|193,194]" open[179,196|180,184|194,195]/ text[196,198] close[198,204|200,203] text[204,205] close[205,211|207,210] text[211,212] end=212
```

## parses: tree

```
Document[0,212]
  childNodes: Element[0,211] name="svg" name[1,4] content[40,205] startTag[0,40] endTag[205,211]
    attributes: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    childNodes[0]: Text[40,42] value="\n\t"
    childNodes[1]: Element[42,97] name="style" name[43,48] content[49,89] startTag[42,49] endTag[89,97]
      childNodes: Text[49,89] value=".a:hover { fill: red } .b { fill: blue }"
    childNodes[2]: Text[97,99] value="\n\t"
    childNodes[3]: Element[99,118] name="rect" selfClosing name[100,104] content[118,118] startTag[99,118]
      attributes: Attribute[105,116] name="class" value="a b" name[105,110] value[112,115]
    childNodes[4]: Text[118,120] value="\n\t"
    childNodes[5]: Element[120,204] name="svg" name[121,124] content[125,198] startTag[120,125] endTag[198,204]
      childNodes[0]: Text[125,128] value="\n\t\t"
      childNodes[1]: Element[128,176] name="style" name[129,134] content[135,168] startTag[128,135] endTag[168,176]
        childNodes: Text[135,168] value="@media print { .c { fill: red } }"
      childNodes[2]: Text[176,179] value="\n\t\t"
      childNodes[3]: Element[179,196] name="rect" selfClosing name[180,184] content[196,196] startTag[179,196]
        attributes: Attribute[185,194] name="class" value="c" name[185,190] value[192,193]
      childNodes[4]: Text[196,198] value="\n\t"
    childNodes[6]: Text[204,205] value="\n"
```

## prints {"mode":"beautify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
	<style>.a:hover { fill: red } .b { fill: blue }</style>
	<rect class="a b"/>
	<svg>
		<style>@media print { .c { fill: red } }</style>
		<rect class="c"/>
	</svg>
</svg>
```

## prints {"mode":"minify","collapseWhitespace":true,"inlineSvgStyles":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><style>.a:hover { fill: red } .b { fill: blue }</style><rect class="a b"/><svg><style>@media print { .c { fill: red } }</style><rect class="c"/></svg></svg>
```

## prints {"mode":"copy"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
	<style>.a:hover { fill: red } .b { fill: blue }</style>
	<rect class="a b"/>
	<svg>
		<style>@media print { .c { fill: red } }</style>
		<rect class="c"/>
	</svg>
</svg>

```
