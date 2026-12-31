## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" open[0,40|1,4] text[40,42] attr[48,53|55,56|54,55|56,57]" attr[58,64|66,67|65,66|67,68]" attr[69,74|76,99|75,76|99,100]" open[42,102|43,47|100,101]/ text[102,104] attr[110,115|117,118|116,117|118,119]" attr[120,126|128,129|127,128|129,130]" attr[131,136|138,164|137,138|164,165]" open[104,167|105,109|165,166]/ text[167,169] attr[175,180|182,184|181,182|184,185]" attr[186,192|194,195|193,194|195,196]" attr[197,202|204,235|203,204|235,236]" open[169,238|170,174|236,237]/ text[238,239] close[239,245|241,244] text[245,246] end=246
```

## parses: tree

```
Document[0,246]
  childNodes: Element[0,245] name="svg" name[1,4] content[40,239] startTag[0,40] endTag[239,245]
    attributes: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    childNodes[0]: Text[40,42] value="\n\t"
    childNodes[1]: Element[42,102] name="rect" selfClosing name[43,47] content[102,102] startTag[42,102]
      attributes[0]: Attribute[48,57] name="width" value="8" name[48,53] value[55,56]
      attributes[1]: Attribute[58,68] name="height" value="1" name[58,64] value[66,67]
      attributes[2]: Attribute[69,100] name="style" value="stroke:blue;fill:url(#a" name[69,74] value[76,99]
    childNodes[2]: Text[102,104] value="\n\t"
    childNodes[3]: Element[104,167] name="rect" selfClosing name[105,109] content[167,167] startTag[104,167]
      attributes[0]: Attribute[110,119] name="width" value="9" name[110,115] value[117,118]
      attributes[1]: Attribute[120,130] name="height" value="1" name[120,126] value[128,129]
      attributes[2]: Attribute[131,165] name="style" value="stroke:blue;fill:rgb(1,2,3" name[131,136] value[138,164]
    childNodes[4]: Text[167,169] value="\n\t"
    childNodes[5]: Element[169,238] name="rect" selfClosing name[170,174] content[238,238] startTag[169,238]
      attributes[0]: Attribute[175,185] name="width" value="11" name[175,180] value[182,184]
      attributes[1]: Attribute[186,196] name="height" value="1" name[186,192] value[194,195]
      attributes[2]: Attribute[197,236] name="style" value="stroke:blue;--X:f(;)/**/ g;-x:'" name[197,202] value[204,235]
    childNodes[6]: Text[238,239] value="\n"
```

## prints {"mode":"beautify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
	<rect width="8" height="1" style="stroke:blue;fill:url(#a"/>
	<rect width="9" height="1" style="stroke:blue;fill:rgb(1,2,3"/>
	<rect width="11" height="1" style="stroke:blue;--X:f(;)/**/ g;-x:'"/>
</svg>
```

## prints {"mode":"minify","collapseWhitespace":true,"cleanupSvgStructure":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><rect width="8" height="1" style="stroke:blue;fill:url(#a"/><rect width="9" height="1" style="stroke:blue;fill:rgb(1,2,3"/><rect width="11" height="1" style="stroke:blue;--X:f(;)/**/ g;-x:'"/></svg>
```

## prints {"mode":"copy"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
	<rect width="8" height="1" style="stroke:blue;fill:url(#a"/>
	<rect width="9" height="1" style="stroke:blue;fill:rgb(1,2,3"/>
	<rect width="11" height="1" style="stroke:blue;--X:f(;)/**/ g;-x:'"/>
</svg>

```
