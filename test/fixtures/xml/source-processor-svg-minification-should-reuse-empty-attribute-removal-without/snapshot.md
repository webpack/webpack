## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" attr[40,45|47,52|46,47|52,53]" attr[54,56|58,58|57,58|58,59]" attr[60,65|67,67|66,67|67,68]" open[0,69|1,4] attr[72,76|78,78|77,78|78,79]" attr[80,86|88,88|87,88|88,89]" attr[90,99|101,101|100,101|101,102]" attr[103,110|112,112|111,112|112,113]" attr[114,118|120,120|119,120|120,121]" attr[122,125|127,127|126,127|127,128]" attr[129,135|137,137|136,137|137,138]" attr[139,148|150,158|149,150|158,159]" open[69,161|70,71|159,160]/ attr[164,169|171,180|170,171|180,181]" attr[182,184|186,187|185,186|187,188]" attr[189,194|196,202|195,196|202,203]" open[161,205|162,163|203,204]/ attr[208,213|215,215|214,215|215,216]" open[205,218|206,207|216,217]/ open[218,233|219,232] attr[238,243|245,273|244,245|273,274]" attr[275,280|282,282|281,282|282,283]" attr[284,289|291,291|290,291|291,292]" open[233,294|234,237|292,293]/ close[294,310|296,309] close[310,316|312,315] end=316
```

## parses: tree

```
Document[0,316]
  childNodes: Element[0,316] name="svg" name[1,4] content[69,310] startTag[0,69] endTag[310,316]
    attributes[0]: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    attributes[1]: Attribute[40,53] name="class" value=" \t" name[40,45] value[47,52]
    attributes[2]: Attribute[54,59] name="id" name[54,56] value[58,58]
    attributes[3]: Attribute[60,68] name="style" name[60,65] value[67,67]
    childNodes[0]: Element[69,161] name="g" selfClosing name[70,71] content[161,161] startTag[69,161]
      attributes[0]: Attribute[72,79] name="fill" name[72,76] value[78,78]
      attributes[1]: Attribute[80,89] name="stroke" name[80,86] value[88,88]
      attributes[2]: Attribute[90,102] name="transform" name[90,99] value[101,101]
      attributes[3]: Attribute[103,113] name="viewBox" name[103,110] value[112,112]
      attributes[4]: Attribute[114,121] name="href" name[114,118] value[120,120]
      attributes[5]: Attribute[122,128] name="dir" name[122,125] value[127,127]
      attributes[6]: Attribute[129,138] name="data-x" name[129,135] value[137,137]
      attributes[7]: Attribute[139,159] name="xml:space" value="preserve" name[139,148] value[150,158]
    childNodes[1]: Element[161,205] name="g" selfClosing name[162,163] content[205,205] startTag[161,205]
      attributes[0]: Attribute[164,181] name="class" value="&Tab;" name[164,169] value[171,180]
      attributes[1]: Attribute[182,188] name="id" value=" " name[182,184] value[186,187]
      attributes[2]: Attribute[189,203] name="style" value=" " name[189,194] value[196,202]
    childNodes[2]: Element[205,218] name="g" selfClosing name[206,207] content[218,218] startTag[205,218]
      attributes: Attribute[208,216] name="CLASS" name[208,213] value[215,215]
    childNodes[3]: Element[218,310] name="foreignObject" name[219,232] content[233,294] startTag[218,233] endTag[294,310]
      childNodes: Element[233,294] name="div" selfClosing name[234,237] content[294,294] startTag[233,294]
        attributes[0]: Attribute[238,274] name="xmlns" value="http://www.w3.org/1999/xhtml" name[238,243] value[245,273]
        attributes[1]: Attribute[275,283] name="class" name[275,280] value[282,282]
        attributes[2]: Attribute[284,292] name="style" name[284,289] value[291,291]
```

## prints {"mode":"beautify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" class=" &#9;" id="" style=""><g
  fill="" stroke="" transform="" viewBox="" href="" dir="" data-x=""
  xml:space="preserve"
/><g class="&amp;Tab;" id=" " style="&#160;"/><g CLASS=""/><foreignObject><div xmlns="http://www.w3.org/1999/xhtml" class="" style=""/></foreignObject></svg>
```

## prints {"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" class=" &#9;" id="" style=""><g fill="" stroke="" transform="" viewBox="" href="" dir="" data-x="" xml:space="preserve"/><g class="&amp;Tab;" id=" " style=" "/><g CLASS=""/><foreignObject><div xmlns="http://www.w3.org/1999/xhtml" class="" style=""/></foreignObject></svg>
```

## prints {"mode":"copy"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" class=" &#9;" id="" style=""><g fill="" stroke="" transform="" viewBox="" href="" dir="" data-x="" xml:space="preserve"/><g class="&amp;Tab;" id=" " style="&#160;"/><g CLASS=""/><foreignObject><div xmlns="http://www.w3.org/1999/xhtml" class="" style=""/></foreignObject></svg>
```

## prints {"mode":"minify","removeEmptyAttributes":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><g href="" data-x="" xml:space="preserve"/><g class="&amp;Tab;" id=" " style=" "/><g/><foreignObject><div xmlns="http://www.w3.org/1999/xhtml" class="" style=""/></foreignObject></svg>
```
