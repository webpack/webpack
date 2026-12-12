## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" attr[40,47|49,60|48,49|60,61]" open[0,62|1,4] text[62,64] open[64,71|65,70] text[71,155] close[155,163|157,162] text[163,165] attr[171,176|178,181|177,178|181,182]" attr[183,189|191,194|190,191|194,195]" attr[196,201|203,206|202,203|206,207]" open[165,209|166,170|207,208]/ text[209,211] attr[217,222|224,226|223,224|226,227]" attr[228,234|236,238|235,236|238,239]" attr[240,245|247,250|246,247|250,251]" open[211,253|212,216|251,252]/ text[253,254] close[254,260|256,259] text[260,261] end=261
```

## parses: tree

```
Document[0,261]
  childNodes: Element[0,260] name="svg" name[1,4] content[62,254] startTag[0,62] endTag[254,260]
    attributes[0]: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    attributes[1]: Attribute[40,61] name="viewBox" value="0 0 100 100" name[40,47] value[49,60]
    childNodes[0]: Text[62,64] value="\n\t"
    childNodes[1]: Element[64,163] name="style" name[65,70] content[71,155] startTag[64,71] endTag[155,163]
      childNodes: Text[71,155] value="\n\t\t.st0:hover { stroke: red }\n\t\t.st0 { stroke: blue }\n\t\t.st1:focus { fill: green }\n\t"
    childNodes[2]: Text[163,165] value="\n\t"
    childNodes[3]: Element[165,209] name="rect" selfClosing name[166,170] content[209,209] startTag[165,209]
      attributes[0]: Attribute[171,182] name="width" value="100" name[171,176] value[178,181]
      attributes[1]: Attribute[183,195] name="height" value="100" name[183,189] value[191,194]
      attributes[2]: Attribute[196,207] name="class" value="st0" name[196,201] value[203,206]
    childNodes[4]: Text[209,211] value="\n\t"
    childNodes[5]: Element[211,253] name="rect" selfClosing name[212,216] content[253,253] startTag[211,253]
      attributes[0]: Attribute[217,227] name="width" value="10" name[217,222] value[224,226]
      attributes[1]: Attribute[228,239] name="height" value="10" name[228,234] value[236,238]
      attributes[2]: Attribute[240,251] name="class" value="st1" name[240,245] value[247,250]
    childNodes[6]: Text[253,254] value="\n"
```

## prints {"mode":"beautify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
	<style>
		.st0:hover { stroke: red }
		.st0 { stroke: blue }
		.st1:focus { fill: green }
	</style>
	<rect width="100" height="100" class="st0"/>
	<rect width="10" height="10" class="st1"/>
</svg>
```

## prints {"mode":"minify","collapseWhitespace":true,"inlineSvgStyles":true,"inlineSvgStylePseudoClasses":[":hover","FOCUS"]}: code

```
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><rect width="100" height="100" style="stroke:blue;stroke:red"/><rect width="10" height="10" style="fill:green"/></svg>
```

## prints {"mode":"minify","collapseWhitespace":true,"inlineSvgStyles":true,"inlineSvgStylePseudoClasses":[":hover"]}: code

```
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><style>
		.st0:hover { stroke: red }
		.st0 { stroke: blue }
		.st1:focus { fill: green }
	</style><rect width="100" height="100" class="st0"/><rect width="10" height="10" class="st1"/></svg>
```

## prints {"mode":"copy"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
	<style>
		.st0:hover { stroke: red }
		.st0 { stroke: blue }
		.st1:focus { fill: green }
	</style>
	<rect width="100" height="100" class="st0"/>
	<rect width="10" height="10" class="st1"/>
</svg>

```
