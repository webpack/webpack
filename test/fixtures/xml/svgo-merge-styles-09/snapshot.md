## tokenizes: tokens

```
attr[5,7|9,13|8,9|13,14]" attr[15,20|22,48|21,22|48,49]" attr[50,57|59,70|58,59|70,71]" open[0,72|1,4] text[72,77] open[77,84|78,83] text[84,108] close[108,116|110,115] text[116,118] attr[125,129|131,131|130,131|131,132]" open[118,133|119,124] text[133,158] close[158,166|160,165] text[166,171] attr[178,182|184,192|183,184|192,193]" open[171,194|172,177] text[194,217] close[217,225|219,224] text[225,227] attr[234,238|240,252|239,240|252,253]" open[227,254|228,233] text[254,278] close[278,286|280,285] text[286,291] attr[297,302|304,307|303,304|307,308]" attr[309,315|317,320|316,317|320,321]" attr[322,327|329,332|328,329|332,333]" attr[334,339|341,421|340,341|421,422]" open[291,424|292,296|422,423]/ text[424,425] close[425,431|427,430] text[431,432] end=432
```

## parses: tree

```
Document[0,432]
  childNodes: Element[0,431] name="svg" name[1,4] content[72,425] startTag[0,72] endTag[425,431]
    attributes[0]: Attribute[5,14] name="id" value="test" name[5,7] value[9,13]
    attributes[1]: Attribute[15,49] name="xmlns" value="http://www.w3.org/2000/svg" name[15,20] value[22,48]
    attributes[2]: Attribute[50,71] name="viewBox" value="0 0 100 100" name[50,57] value[59,70]
    childNodes[0]: Text[72,77] value="\n    "
    childNodes[1]: Element[77,116] name="style" name[78,83] content[84,108] startTag[77,84] endTag[108,116]
      childNodes: Text[84,108] value="\n\t  .a { fill: blue; }\n\t"
    childNodes[2]: Text[116,118] value="\n\t"
    childNodes[3]: Element[118,166] name="style" name[119,124] content[133,158] startTag[118,133] endTag[158,166]
      attributes: Attribute[125,132] name="type" name[125,129] value[131,131]
      childNodes: Text[133,158] value="\n\t  .b { fill: green; }\n\t"
    childNodes[4]: Text[166,171] value="\n    "
    childNodes[5]: Element[171,225] name="style" name[172,177] content[194,217] startTag[171,194] endTag[217,225]
      attributes: Attribute[178,193] name="type" value="text/css" name[178,182] value[184,192]
      childNodes: Text[194,217] value="\n\t  .c { fill: red; }\n\t"
    childNodes[6]: Text[225,227] value="\n\t"
    childNodes[7]: Element[227,286] name="style" name[228,233] content[254,278] startTag[227,254] endTag[278,286]
      attributes: Attribute[234,253] name="type" value="text/invalid" name[234,238] value[240,252]
      childNodes: Text[254,278] value="\n\t  .d { fill: blue; }\n\t"
    childNodes[8]: Text[286,291] value="\n    "
    childNodes[9]: Element[291,424] name="rect" selfClosing name[292,296] content[424,424] startTag[291,424]
      attributes[0]: Attribute[297,308] name="width" value="100" name[297,302] value[304,307]
      attributes[1]: Attribute[309,321] name="height" value="100" name[309,315] value[317,320]
      attributes[2]: Attribute[322,333] name="class" value="st0" name[322,327] value[329,332]
      attributes[3]: Attribute[334,422] name="style" value="stroke-width:3;margin-top:1em;margin-right:1em;margin-bottom:1em;margin-left:1em" name[334,339] value[341,421]
    childNodes[10]: Text[424,425] value="\n"
```

## prints {"mode":"beautify"}: code

```
<svg id="test" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
    <style>
	  .a { fill: blue; }
	</style>
	<style type="">
	  .b { fill: green; }
	</style>
    <style type="text/css">
	  .c { fill: red; }
	</style>
	<style type="text/invalid">
	  .d { fill: blue; }
	</style>
    <rect
  width="100" height="100" class="st0"
  style="stroke-width:3;margin-top:1em;margin-right:1em;margin-bottom:1em;margin-left:1em"
/>
</svg>
```

## prints {"mode":"minify","collapseWhitespace":true,"sortAttributes":true,"removeEmptyAttributes":true,"renderEmbeddedSource":"builtin"}: code

```
<svg id="test" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg"><style>.a{fill:blue}</style><style>.b{fill:green}</style><style type="text/css">.c{fill:red}</style><style type="text/invalid">
	  .d { fill: blue; }
	</style><rect class="st0" height="100" style="stroke-width:3;margin:1em" width="100"/></svg>
```

## prints {"mode":"minify"}: code

```
<svg id="test" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
    <style>
	  .a { fill: blue; }
	</style>
	<style type="">
	  .b { fill: green; }
	</style>
    <style type="text/css">
	  .c { fill: red; }
	</style>
	<style type="text/invalid">
	  .d { fill: blue; }
	</style>
    <rect width="100" height="100" class="st0" style="stroke-width:3;margin-top:1em;margin-right:1em;margin-bottom:1em;margin-left:1em"/>
</svg>
```

## prints {"mode":"copy"}: code

```
<svg id="test" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
    <style>
	  .a { fill: blue; }
	</style>
	<style type="">
	  .b { fill: green; }
	</style>
    <style type="text/css">
	  .c { fill: red; }
	</style>
	<style type="text/invalid">
	  .d { fill: blue; }
	</style>
    <rect width="100" height="100" class="st0" style="stroke-width:3;margin-top:1em;margin-right:1em;margin-bottom:1em;margin-left:1em"/>
</svg>

```
