## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" open[0,40|1,4] attr[46,48|50,51|49,50|51,52]" attr[53,54|56,62|55,56|62,63]" attr[64,73|75,91|74,75|91,92]" open[40,94|41,45|92,93]/ attr[109,113|115,117|114,115|117,118]" attr[119,123|125,131|124,125|131,132]" open[94,134|95,108|132,133]/ attr[140,141|143,147|142,143|147,148]" attr[149,158|160,168|159,160|168,169]" open[134,171|135,139|169,170]/ close[171,177|173,176] text[177,178] end=178
```

## parses: tree

```
Document[0,178]
  childNodes: Element[0,177] name="svg" name[1,4] content[40,171] startTag[0,40] endTag[171,177]
    attributes: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    childNodes[0]: Element[40,94] name="path" selfClosing name[41,45] content[94,94] startTag[40,94]
      attributes[0]: Attribute[46,52] name="id" value="a" name[46,48] value[50,51]
      attributes[1]: Attribute[53,63] name="d" value="M0 0h1" name[53,54] value[56,62]
      attributes[2]: Attribute[64,92] name="transform" value="translate(001 0)" name[64,73] value[75,91]
    childNodes[1]: Element[94,134] name="animateMotion" selfClosing name[95,108] content[134,134] startTag[94,134]
      attributes[0]: Attribute[109,118] name="href" value="#a" name[109,113] value[115,117]
      attributes[1]: Attribute[119,132] name="path" value="M0 0h5" name[119,123] value[125,131]
    childNodes[2]: Element[134,171] name="path" selfClosing name[135,139] content[171,171] startTag[134,171]
      attributes[0]: Attribute[140,148] name="d" value="M0 0" name[140,141] value[143,147]
      attributes[1]: Attribute[149,169] name="transform" value="scale(1)" name[149,158] value[160,168]
```

## prints {"mode":"beautify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><path id="a" d="M0 0h1" transform="translate(001 0)"/><animateMotion href="#a" path="M0 0h5"/><path d="M0 0" transform="scale(1)"/></svg>
```

## prints {"mode":"copy"}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><path id="a" d="M0 0h1" transform="translate(001 0)"/><animateMotion href="#a" path="M0 0h5"/><path d="M0 0" transform="scale(1)"/></svg>

```
