## tokenizes: tokens

```
comment[0,38|2,36|0,2]<? text[38,39] comment[39,64|43,61|39,43]<!-- text[64,65] attr[70,75|77,103|76,77|103,104]" attr[105,112|114,123|113,114|123,124]" open[65,125|66,69] text[125,127] open[127,134|128,133] text[134,181] close[181,189|183,188] text[189,191] attr[199,204|206,209|205,206|209,210]" attr[211,213|215,216|214,215|216,217]" attr[218,220|222,223|221,222|223,224]" attr[225,226|228,229|227,228|229,230]" attr[231,236|238,253|237,238|253,254]" open[191,257|192,198|255,256]/ text[257,258] close[258,264|260,263] text[264,265] end=265
```

## parses: tree

```
Document[0,265]
  childNodes[0]: ProcessingInstruction[0,38] name="xml" value="version=\"1.0\" encoding=\"UTF-8\""
  childNodes[1]: Comment[39,64] value=" an editor's note "
  childNodes[2]: Element[65,264] name="svg" name[66,69] content[125,258] startTag[65,125] endTag[258,264]
    attributes[0]: Attribute[70,104] name="xmlns" value="http://www.w3.org/2000/svg" name[70,75] value[77,103]
    attributes[1]: Attribute[105,124] name="viewBox" value="0 0 10 10" name[105,112] value[114,123]
    childNodes[0]: Text[125,127] value="\n\t"
    childNodes[1]: Element[127,189] name="style" name[128,133] content[134,181] startTag[127,134] endTag[181,189]
      childNodes: Text[134,181] value="\n\t\t.dot { fill: #ff0000; user-select: none; }\n\t"
    childNodes[2]: Text[189,191] value="\n\t"
    childNodes[3]: Element[191,257] name="circle" selfClosing name[192,198] content[257,257] startTag[191,257]
      attributes[0]: Attribute[199,210] name="class" value="dot" name[199,204] value[206,209]
      attributes[1]: Attribute[211,217] name="cx" value="5" name[211,213] value[215,216]
      attributes[2]: Attribute[218,224] name="cy" value="5" name[218,220] value[222,223]
      attributes[3]: Attribute[225,230] name="r" value="4" name[225,226] value[228,229]
      attributes[4]: Attribute[231,254] name="style" value="stroke: #00ff00" name[231,236] value[238,253]
    childNodes[4]: Text[257,258] value="\n"
```

## prints {"mode":"beautify"}: code

```
<?xml version="1.0" encoding="UTF-8"?><!-- an editor's note --><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 10 10">
	<style>
		.dot { fill: #ff0000; user-select: none; }
	</style>
	<circle class="dot" cx="5" cy="5" r="4" style="stroke: #00ff00"/>
</svg>
```

## prints {"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 10 10">
	<style>
		.dot { fill: #ff0000; user-select: none; }
	</style>
	<circle class="dot" cx="5" cy="5" r="4" style="stroke: #00ff00"/>
</svg>
```

## prints {"mode":"minify","renderEmbeddedSource":"builtin"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 10 10">
	<style>.dot{fill:red;user-select:none}</style>
	<circle class="dot" cx="5" cy="5" r="4" style="stroke:#0f0"/>
</svg>
```

## prints {"mode":"minify","renderEmbeddedSource":{"name":"builtin","options":{"environment":{"browsers":["chrome 50"]}}}}: code

```
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 10 10">
	<style>.dot{fill:red;-webkit-user-select:none;user-select:none}</style>
	<circle class="dot" cx="5" cy="5" r="4" style="stroke:#0f0"/>
</svg>
```

## prints {"mode":"copy"}: code

```
<?xml version="1.0" encoding="UTF-8"?>
<!-- an editor's note -->
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 10 10">
	<style>
		.dot { fill: #ff0000; user-select: none; }
	</style>
	<circle class="dot" cx="5" cy="5" r="4" style="stroke: #00ff00" />
</svg>

```
