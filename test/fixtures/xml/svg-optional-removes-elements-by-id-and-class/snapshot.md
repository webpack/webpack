## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" open[0,40|1,4] text[40,42] attr[48,50|52,58|51,52|58,59]" attr[60,65|67,68|66,67|68,69]" attr[70,76|78,79|77,78|79,80]" open[42,82|43,47|80,81]/ text[82,84] attr[87,92|94,103|93,94|103,104]" open[84,105|85,86] attr[111,116|118,119|117,118|119,120]" attr[121,127|129,130|128,129|130,131]" open[105,133|106,110|131,132]/ close[133,137|135,136] text[137,139] attr[145,150|152,159|151,152|159,160]" attr[161,166|168,169|167,168|169,170]" attr[171,177|179,180|178,179|180,181]" open[139,183|140,144|181,182]/ text[183,185] attr[191,193|195,199|194,195|199,200]" attr[201,206|208,213|207,208|213,214]" attr[215,220|222,223|221,222|223,224]" attr[225,231|233,234|232,233|234,235]" open[185,237|186,190|235,236]/ text[237,238] close[238,244|240,243] text[244,245] end=245
```

## parses: tree

```
Document[0,245]
  childNodes: Element[0,244] name="svg" name[1,4] content[40,238] startTag[0,40] endTag[238,244]
    attributes: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    childNodes[0]: Text[40,42] value="\n\t"
    childNodes[1]: Element[42,82] name="rect" selfClosing name[43,47] content[82,82] startTag[42,82]
      attributes[0]: Attribute[48,59] name="id" value="remove" name[48,50] value[52,58]
      attributes[1]: Attribute[60,69] name="width" value="1" name[60,65] value[67,68]
      attributes[2]: Attribute[70,80] name="height" value="1" name[70,76] value[78,79]
    childNodes[2]: Text[82,84] value="\n\t"
    childNodes[3]: Element[84,137] name="g" name[85,86] content[105,133] startTag[84,105] endTag[133,137]
      attributes: Attribute[87,104] name="class" value="keep drop" name[87,92] value[94,103]
      childNodes: Element[105,133] name="rect" selfClosing name[106,110] content[133,133] startTag[105,133]
        attributes[0]: Attribute[111,120] name="width" value="2" name[111,116] value[118,119]
        attributes[1]: Attribute[121,131] name="height" value="1" name[121,127] value[129,130]
    childNodes[4]: Text[137,139] value="\n\t"
    childNodes[5]: Element[139,183] name="rect" selfClosing name[140,144] content[183,183] startTag[139,183]
      attributes[0]: Attribute[145,160] name="class" value="dropped" name[145,150] value[152,159]
      attributes[1]: Attribute[161,170] name="width" value="3" name[161,166] value[168,169]
      attributes[2]: Attribute[171,181] name="height" value="1" name[171,177] value[179,180]
    childNodes[6]: Text[183,185] value="\n\t"
    childNodes[7]: Element[185,237] name="rect" selfClosing name[186,190] content[237,237] startTag[185,237]
      attributes[0]: Attribute[191,200] name="id" value="kept" name[191,193] value[195,199]
      attributes[1]: Attribute[201,214] name="class" value="other" name[201,206] value[208,213]
      attributes[2]: Attribute[215,224] name="width" value="4" name[215,220] value[222,223]
      attributes[3]: Attribute[225,235] name="height" value="1" name[225,231] value[233,234]
    childNodes[8]: Text[237,238] value="\n"
```

## prints {"mode":"beautify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
	<rect id="remove" width="1" height="1"/>
	<g class="keep drop"><rect width="2" height="1"/></g>
	<rect class="dropped" width="3" height="1"/>
	<rect id="kept" class="other" width="4" height="1"/>
</svg>
```

## prints {"mode":"minify","collapseWhitespace":true,"removeSvgElements":{"id":["remove"],"class":["drop"]}}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><rect class="dropped" width="3" height="1"/><rect id="kept" class="other" width="4" height="1"/></svg>
```

## prints {"mode":"copy"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
	<rect id="remove" width="1" height="1"/>
	<g class="keep drop"><rect width="2" height="1"/></g>
	<rect class="dropped" width="3" height="1"/>
	<rect id="kept" class="other" width="4" height="1"/>
</svg>

```
