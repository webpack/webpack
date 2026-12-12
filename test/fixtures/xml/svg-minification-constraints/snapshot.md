## tokenizes: tokens

```
doctype[0,208|10,13|-1,-1|-1,-1|15,206] text[208,209] attr[214,219|221,247|220,221|247,248]" attr[249,256|258,301|257,258|301,302]" open[209,303|210,213] attr[306,313|315,319|314,315|319,320]" attr[321,329|331,335|330,331|335,336]" attr[337,342|344,357|343,344|357,358]" open[303,359|304,305] attr[365,366|368,396|367,368|396,397]" open[359,399|360,364|397,398]/ close[399,403|401,402] attr[409,413|415,422|414,415|422,423]" attr[424,425|427,433|426,427|433,434]" attr[435,436|438,444|437,438|444,445]" attr[446,451|453,459|452,453|459,460]" attr[461,467|469,475|468,469|475,476]" attr[477,482|484,499|483,484|499,500]" open[403,502|404,408|500,501]/ close[502,508|504,507] text[508,509] end=509
```

## parses: tree

```
Document[0,509]
  childNodes[0]: Doctype[0,208] name="svg"
  childNodes[1]: Element[209,508] name="svg" name[210,213] content[303,502] startTag[209,303] endTag[502,508]
    attributes[0]: Attribute[214,248] name="xmlns" value="http://www.w3.org/2000/svg" name[214,219] value[221,247]
    attributes[1]: Attribute[249,302] name="xmlns:e" value="http://www.inkscape.org/namespaces/inkscape" name[249,256] value[258,301]
    childNodes[0]: Element[303,403] name="g" name[304,305] content[359,399] startTag[303,359] endTag[399,403]
      attributes[0]: Attribute[306,320] name="e:label" value="kept" name[306,313] value[315,319]
      attributes[1]: Attribute[321,336] name="e:unused" value="drop" name[321,329] value[331,335]
      attributes[2]: Attribute[337,358] name="style" value="fill: #ff0000" name[337,342] value[344,357]
      childNodes: Element[359,399] name="path" selfClosing name[360,364] content[399,399] startTag[359,399]
        attributes: Attribute[365,397] name="d" value="M000.00 000.00L001.00 002.00" name[365,366] value[368,396]
    childNodes[1]: Element[403,502] name="rect" selfClosing name[404,408] content[502,502] startTag[403,502]
      attributes[0]: Attribute[409,423] name="fill" value="#ff0000" name[409,413] value[415,422]
      attributes[1]: Attribute[424,434] name="x" value="001.00" name[424,425] value[427,433]
      attributes[2]: Attribute[435,445] name="y" value="002.00" name[435,436] value[438,444]
      attributes[3]: Attribute[446,460] name="width" value="003.00" name[446,451] value[453,459]
      attributes[4]: Attribute[461,476] name="height" value="004.00" name[461,467] value[469,475]
      attributes[5]: Attribute[477,500] name="style" value="stroke: #ff0000" name[477,482] value[484,499]
```

## prints {"mode":"beautify"}: code

```
<!DOCTYPE svg [<!ATTLIST g e:label CDATA #FIXED "kept"><!ATTLIST g style CDATA #FIXED "fill: #ff0000"><!ATTLIST path d CDATA #FIXED "M000.00 000.00L001.00 002.00"><!ATTLIST rect fill CDATA #FIXED "#ff0000">]><svg
  xmlns="http://www.w3.org/2000/svg"
  xmlns:e="http://www.inkscape.org/namespaces/inkscape"
><g e:label="kept" e:unused="drop" style="fill: #ff0000"><path d="M000.00 000.00L001.00 002.00"/></g><rect
  fill="#ff0000" x="001.00" y="002.00" width="003.00" height="004.00"
  style="stroke: #ff0000"
/></svg>
```

## prints {"mode":"minify"}: code

```
<!DOCTYPE svg [<!ATTLIST g e:label CDATA #FIXED "kept"><!ATTLIST g style CDATA #FIXED "fill: #ff0000"><!ATTLIST path d CDATA #FIXED "M000.00 000.00L001.00 002.00"><!ATTLIST rect fill CDATA #FIXED "#ff0000">]><svg xmlns="http://www.w3.org/2000/svg" xmlns:e="http://www.inkscape.org/namespaces/inkscape"><g e:label="kept" e:unused="drop" style="fill: #ff0000"><path d="M000.00 000.00L001.00 002.00"/></g><rect fill="#ff0000" x="001.00" y="002.00" width="003.00" height="004.00" style="stroke: #ff0000"/></svg>
```

## prints {"mode":"copy"}: code

```
<!DOCTYPE svg [<!ATTLIST g e:label CDATA #FIXED "kept"><!ATTLIST g style CDATA #FIXED "fill: #ff0000"><!ATTLIST path d CDATA #FIXED "M000.00 000.00L001.00 002.00"><!ATTLIST rect fill CDATA #FIXED "#ff0000">]>
<svg xmlns="http://www.w3.org/2000/svg" xmlns:e="http://www.inkscape.org/namespaces/inkscape"><g e:label="kept" e:unused="drop" style="fill: #ff0000"><path d="M000.00 000.00L001.00 002.00"/></g><rect fill="#ff0000" x="001.00" y="002.00" width="003.00" height="004.00" style="stroke: #ff0000"/></svg>

```
