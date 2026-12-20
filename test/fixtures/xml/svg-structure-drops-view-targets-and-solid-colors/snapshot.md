## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" open[0,40|1,4] text[40,42] attr[48,50|52,55|51,52|55,56]" attr[57,64|66,75|65,66|75,76]" attr[77,87|89,90|88,89|90,91]" open[42,93|43,47|91,92]/ text[93,95] attr[107,118|120,123|119,120|123,124]" open[95,126|96,106|124,125]/ text[126,128] open[128,134|129,133] attr[146,148|150,155|149,150|155,156]" open[134,158|135,145|156,157]/ close[158,165|160,164] text[165,167] attr[170,180|182,186|181,182|186,187]" open[167,189|168,169|187,188]/ text[189,190] close[190,196|192,195] text[196,197] end=197
```

## parses: tree

```
Document[0,197]
  childNodes: Element[0,196] name="svg" name[1,4] content[40,190] startTag[0,40] endTag[190,196]
    attributes: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    childNodes[0]: Text[40,42] value="\n\t"
    childNodes[1]: Element[42,93] name="view" selfClosing name[43,47] content[93,93] startTag[42,93]
      attributes[0]: Attribute[48,56] name="id" value="one" name[48,50] value[52,55]
      attributes[1]: Attribute[57,76] name="viewBox" value="0 0 10 10" name[57,64] value[66,75]
      attributes[2]: Attribute[77,91] name="viewTarget" value="a" name[77,87] value[89,90]
    childNodes[2]: Text[93,95] value="\n\t"
    childNodes[3]: Element[95,126] name="solidColor" selfClosing name[96,106] content[126,126] startTag[95,126]
      attributes: Attribute[107,124] name="solid-color" value="red" name[107,118] value[120,123]
    childNodes[4]: Text[126,128] value="\n\t"
    childNodes[5]: Element[128,165] name="defs" name[129,133] content[134,158] startTag[128,134] endTag[158,165]
      childNodes: Element[134,158] name="solidColor" selfClosing name[135,145] content[158,158] startTag[134,158]
        attributes: Attribute[146,156] name="id" value="named" name[146,148] value[150,155]
    childNodes[6]: Text[165,167] value="\n\t"
    childNodes[7]: Element[167,189] name="g" selfClosing name[168,169] content[189,189] startTag[167,189]
      attributes: Attribute[170,187] name="viewTarget" value="kept" name[170,180] value[182,186]
    childNodes[8]: Text[189,190] value="\n"
```

## prints {"mode":"beautify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
	<view id="one" viewBox="0 0 10 10" viewTarget="a"/>
	<solidColor solid-color="red"/>
	<defs><solidColor id="named"/></defs>
	<g viewTarget="kept"/>
</svg>
```

## prints {"mode":"minify","collapseWhitespace":true,"cleanupSvgStructure":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><view id="one" viewBox="0 0 10 10"/><solidColor solid-color="red"/><solidColor id="named"/><g viewTarget="kept"/></svg>
```

## prints {"mode":"copy"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
	<view id="one" viewBox="0 0 10 10" viewTarget="a"/>
	<solidColor solid-color="red"/>
	<defs><solidColor id="named"/></defs>
	<g viewTarget="kept"/>
</svg>

```
