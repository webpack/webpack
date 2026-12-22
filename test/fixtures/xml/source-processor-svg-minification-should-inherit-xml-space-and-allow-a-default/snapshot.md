## tokenizes: tokens

```
attr[6,15|17,25|16,17|25,26]" open[0,27|1,5] attr[32,37|39,65|38,39|65,66]" open[27,67|28,31] text[67,68] open[68,71|69,70] text[71,72] close[72,76|74,75] attr[79,88|90,97|89,90|97,98]" open[76,99|77,78] text[99,100] open[100,103|101,102] text[103,104] close[104,108|106,107] open[108,114|109,113] text[114,118] attr[125,134|136,143|135,136|143,144]" open[118,145|119,124] text[145,149] close[149,157|151,156] text[157,160] close[160,167|162,166] text[167,168] close[168,172|170,171] text[172,173] close[173,179|175,178] close[179,186|181,185] end=186
```

## parses: tree

```
Document[0,186]
  childNodes: Element[0,186] name="root" name[1,5] content[27,179] startTag[0,27] endTag[179,186]
    attributes: Attribute[6,26] name="xml:space" value="preserve" name[6,15] value[17,25]
    childNodes: Element[27,179] name="svg" name[28,31] content[67,173] startTag[27,67] endTag[173,179]
      attributes: Attribute[32,66] name="xmlns" value="http://www.w3.org/2000/svg" name[32,37] value[39,65]
      childNodes[0]: Text[67,68] value=" "
      childNodes[1]: Element[68,76] name="g" name[69,70] content[71,72] startTag[68,71] endTag[72,76]
        childNodes: Text[71,72] value=" "
      childNodes[2]: Element[76,172] name="g" name[77,78] content[99,168] startTag[76,99] endTag[168,172]
        attributes: Attribute[79,98] name="xml:space" value="default" name[79,88] value[90,97]
        childNodes[0]: Text[99,100] value=" "
        childNodes[1]: Element[100,108] name="g" name[101,102] content[103,104] startTag[100,103] endTag[104,108]
          childNodes: Text[103,104] value=" "
        childNodes[2]: Element[108,167] name="text" name[109,113] content[114,160] startTag[108,114] endTag[160,167]
          childNodes[0]: Text[114,118] value=" A  "
          childNodes[1]: Element[118,157] name="tspan" name[119,124] content[145,149] startTag[118,145] endTag[149,157]
            attributes: Attribute[125,144] name="xml:space" value="default" name[125,134] value[136,143]
            childNodes: Text[145,149] value=" B  "
          childNodes[2]: Text[157,160] value=" C "
        childNodes[3]: Text[167,168] value=" "
      childNodes[3]: Text[172,173] value=" "
```

## prints {"mode":"beautify"}: code

```
<root xml:space="preserve"><svg xmlns="http://www.w3.org/2000/svg"> <g> </g><g xml:space="default"> <g> </g><text> A  <tspan xml:space="default"> B  </tspan> C </text> </g> </svg></root>
```

## prints {"mode":"minify","collapseWhitespace":true}: code

```
<root xml:space="preserve"><svg xmlns="http://www.w3.org/2000/svg"><g/><g xml:space="default"><g/><text> A  <tspan xml:space="default"> B  </tspan> C </text></g></svg></root>
```
