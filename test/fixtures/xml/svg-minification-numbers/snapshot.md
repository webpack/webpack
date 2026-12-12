## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" attr[40,47|49,84|48,49|84,85]" open[0,86|1,4] text[86,88] open[88,95|89,94] text[95,120] close[120,128|122,127] text[128,130] attr[136,137|139,149|138,139|149,150]" attr[151,152|154,162|153,154|162,163]" attr[164,169|171,178|170,171|178,179]" attr[180,186|188,196|187,188|196,197]" open[130,199|131,135|197,198]/ text[199,201] attr[210,212|214,219|213,214|219,220]" attr[221,227|229,266|228,229|266,267]" open[201,269|202,209|267,268]/ text[269,271] attr[277,278|280,286|279,280|286,287]" open[271,288|272,276] text[288,291] open[291,298|292,297] text[298,301] close[301,309|303,308] text[309,312] close[312,319|314,318] text[319,320] close[320,326|322,325] text[326,327] end=327
```

## parses: tree

```
Document[0,327]
  childNodes: Element[0,326] name="svg" name[1,4] content[86,320] startTag[0,86] endTag[320,326]
    attributes[0]: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    attributes[1]: Attribute[40,85] name="viewBox" value="+000.00, 000.00, 0010.000, 0010.000" name[40,47] value[49,84]
    childNodes[0]: Text[86,88] value="\n\t"
    childNodes[1]: Element[88,128] name="style" name[89,94] content[95,120] startTag[88,95] endTag[120,128]
      childNodes: Text[95,120] value="polygon { fill: #ff0000 }"
    childNodes[2]: Text[128,130] value="\n\t"
    childNodes[3]: Element[130,199] name="rect" selfClosing name[131,135] content[199,199] startTag[130,199]
      attributes[0]: Attribute[136,150] name="x" value="+000.500px" name[136,137] value[139,149]
      attributes[1]: Attribute[151,163] name="y" value="001.2500" name[151,152] value[154,162]
      attributes[2]: Attribute[164,179] name="width" value="0008.00" name[164,169] value[171,178]
      attributes[3]: Attribute[180,197] name="height" value="0007.500" name[180,186] value[188,196]
    childNodes[4]: Text[199,201] value="\n\t"
    childNodes[5]: Element[201,269] name="polygon" selfClosing name[202,209] content[269,269] startTag[201,269]
      attributes[0]: Attribute[210,220] name="id" value="shape" name[210,212] value[214,219]
      attributes[1]: Attribute[221,267] name="points" value="+001.000, 0002.000 0003.500, 0004.500" name[221,227] value[229,266]
    childNodes[6]: Text[269,271] value="\n\t"
    childNodes[7]: Element[271,319] name="text" name[272,276] content[288,312] startTag[271,288] endTag[312,319]
      attributes: Attribute[277,287] name="x" value="001.00" name[277,278] value[280,286]
      childNodes[0]: Text[288,291] value=" A "
      childNodes[1]: Element[291,309] name="tspan" name[292,297] content[298,301] startTag[291,298] endTag[301,309]
        childNodes: Text[298,301] value=" B "
      childNodes[2]: Text[309,312] value=" C "
    childNodes[8]: Text[319,320] value="\n"
```

## prints {"mode":"beautify"}: code

```
<svg
  xmlns="http://www.w3.org/2000/svg"
  viewBox="+000.00, 000.00, 0010.000, 0010.000"
>
	<style>polygon { fill: #ff0000 }</style>
	<rect x="+000.500px" y="001.2500" width="0008.00" height="0007.500"/>
	<polygon id="shape" points="+001.000, 0002.000 0003.500, 0004.500"/>
	<text x="001.00"> A <tspan> B </tspan> C </text>
</svg>
```

## prints {"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" viewBox="+000.00, 000.00, 0010.000, 0010.000">
	<style>polygon { fill: #ff0000 }</style>
	<rect x="+000.500px" y="001.2500" width="0008.00" height="0007.500"/>
	<polygon id="shape" points="+001.000, 0002.000 0003.500, 0004.500"/>
	<text x="001.00"> A <tspan> B </tspan> C </text>
</svg>
```

## prints {"mode":"copy"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" viewBox="+000.00, 000.00, 0010.000, 0010.000">
	<style>polygon { fill: #ff0000 }</style>
	<rect x="+000.500px" y="001.2500" width="0008.00" height="0007.500"/>
	<polygon id="shape" points="+001.000, 0002.000 0003.500, 0004.500"/>
	<text x="001.00"> A <tspan> B </tspan> C </text>
</svg>

```
