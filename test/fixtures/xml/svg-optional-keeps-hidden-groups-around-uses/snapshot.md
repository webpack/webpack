## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" open[0,40|1,4] open[40,46|41,45] attr[52,54|56,57|55,56|57,58]" attr[59,64|66,67|65,66|67,68]" attr[69,75|77,78|76,77|78,79]" attr[80,90|92,99|91,92|99,100]" open[46,102|47,51|100,101]/ close[102,109|104,108] attr[112,122|124,130|123,124|130,131]" open[109,132|110,111] attr[137,141|143,145|142,143|145,146]" open[132,148|133,136|146,147]/ close[148,152|150,151] attr[155,157|159,160|158,159|160,161]" open[152,162|153,154] attr[168,173|175,176|174,175|176,177]" attr[178,184|186,187|185,186|187,188]" attr[189,196|198,199|197,198|199,200]" open[162,202|163,167|200,201]/ attr[208,213|215,216|214,215|216,217]" attr[218,224|226,227|225,226|227,228]" open[202,230|203,207|228,229]/ close[230,234|232,233] attr[239,243|245,247|244,245|247,248]" attr[249,255|257,264|256,257|264,265]" open[234,267|235,238|265,266]/ attr[275,277|279,280|278,279|280,281]" open[267,283|268,274|281,282]/ close[283,289|285,288] text[289,290] end=290
```

## parses: tree

```
Document[0,290]
  childNodes: Element[0,289] name="svg" name[1,4] content[40,283] startTag[0,40] endTag[283,289]
    attributes: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    childNodes[0]: Element[40,109] name="defs" name[41,45] content[46,102] startTag[40,46] endTag[102,109]
      childNodes: Element[46,102] name="rect" selfClosing name[47,51] content[102,102] startTag[46,102]
        attributes[0]: Attribute[52,58] name="id" value="r" name[52,54] value[56,57]
        attributes[1]: Attribute[59,68] name="width" value="1" name[59,64] value[66,67]
        attributes[2]: Attribute[69,79] name="height" value="1" name[69,75] value[77,78]
        attributes[3]: Attribute[80,100] name="visibility" value="visible" name[80,90] value[92,99]
    childNodes[1]: Element[109,152] name="g" name[110,111] content[132,148] startTag[109,132] endTag[148,152]
      attributes: Attribute[112,131] name="visibility" value="hidden" name[112,122] value[124,130]
      childNodes: Element[132,148] name="use" selfClosing name[133,136] content[148,148] startTag[132,148]
        attributes: Attribute[137,146] name="href" value="#r" name[137,141] value[143,145]
    childNodes[2]: Element[152,234] name="g" name[153,154] content[162,230] startTag[152,162] endTag[230,234]
      attributes: Attribute[155,161] name="id" value="g" name[155,157] value[159,160]
      childNodes[0]: Element[162,202] name="rect" selfClosing name[163,167] content[202,202] startTag[162,202]
        attributes[0]: Attribute[168,177] name="width" value="1" name[168,173] value[175,176]
        attributes[1]: Attribute[178,188] name="height" value="1" name[178,184] value[186,187]
        attributes[2]: Attribute[189,200] name="opacity" value="0" name[189,196] value[198,199]
      childNodes[1]: Element[202,230] name="rect" selfClosing name[203,207] content[230,230] startTag[202,230]
        attributes[0]: Attribute[208,217] name="width" value="0" name[208,213] value[215,216]
        attributes[1]: Attribute[218,228] name="height" value="1" name[218,224] value[226,227]
    childNodes[3]: Element[234,267] name="use" selfClosing name[235,238] content[267,267] startTag[234,267]
      attributes[0]: Attribute[239,248] name="href" value="#g" name[239,243] value[245,247]
      attributes[1]: Attribute[249,265] name="filter" value="url(#f)" name[249,255] value[257,264]
    childNodes[4]: Element[267,283] name="filter" selfClosing name[268,274] content[283,283] startTag[267,283]
      attributes: Attribute[275,281] name="id" value="f" name[275,277] value[279,280]
```

## prints {"xml":true,"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><defs><rect id="r" width="1" height="1" visibility="visible"/></defs><g visibility="hidden"><use href="#r"/></g><g id="g"><rect width="1" height="1" opacity="0"/><rect width="0" height="1"/></g><use href="#g" filter="url(#f)"/><filter id="f"/></svg>
```

## prints {"xml":true,"mode":"minify","collapseWhitespace":true,"removeHiddenSvgElements":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><defs><rect id="r" width="1" height="1" visibility="visible"/></defs><g visibility="hidden"><use href="#r"/></g><g id="g"><rect width="1" height="1" opacity="0"/><rect width="0" height="1"/></g><use href="#g" filter="url(#f)"/><filter id="f"/></svg>
```
