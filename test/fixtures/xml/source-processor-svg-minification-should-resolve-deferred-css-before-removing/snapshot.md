## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" attr[40,47|49,59|48,49|59,60]" open[0,61|1,4] attr[64,69|71,84|70,71|84,85]" open[61,87|62,63|85,86]/ attr[90,92|94,98|93,94|98,99]" attr[100,105|107,118|106,107|118,119]" open[87,121|88,89|119,120]/ attr[127,131|133,140|132,133|140,141]" attr[142,147|149,164|148,149|164,165]" attr[166,167|169,177|168,169|177,178]" attr[179,188|190,200|189,190|200,201]" open[121,203|122,126|201,202]/ close[203,209|205,208] end=209
```

## parses: tree

```
Document[0,209]
  childNodes: Element[0,209] name="svg" name[1,4] content[61,203] startTag[0,61] endTag[203,209]
    attributes[0]: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    attributes[1]: Attribute[40,60] name="xmlns:p" value="urn:unused" name[40,47] value[49,59]
    childNodes[0]: Element[61,87] name="g" selfClosing name[62,63] content[87,87] startTag[61,87]
      attributes: Attribute[64,85] name="style" value="/* p:Thing */" name[64,69] value[71,84]
    childNodes[1]: Element[87,121] name="g" selfClosing name[88,89] content[121,121] startTag[87,121]
      attributes[0]: Attribute[90,99] name="id" value="keep" name[90,92] value[94,98]
      attributes[1]: Attribute[100,119] name="style" value="/* empty */" name[100,105] value[107,118]
    childNodes[2]: Element[121,203] name="path" selfClosing name[122,126] content[203,203] startTag[121,203]
      attributes[0]: Attribute[127,141] name="fill" value="#ff0000" name[127,131] value[133,140]
      attributes[1]: Attribute[142,165] name="style" value="stroke: #ff0000" name[142,147] value[149,164]
      attributes[2]: Attribute[166,178] name="d" value="M000 000" name[166,167] value[169,177]
      attributes[3]: Attribute[179,201] name="transform" value="scale(001)" name[179,188] value[190,200]
```

## prints {"mode":"beautify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" xmlns:p="urn:unused"><g style="/* p:Thing */"/><g id="keep" style="/* empty */"/><path
  fill="#ff0000" style="stroke: #ff0000" d="M000 000" transform="scale(001)"
/></svg>
```

## prints {"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" xmlns:p="urn:unused"><g style="/* p:Thing */"/><g id="keep" style="/* empty */"/><path fill="#ff0000" style="stroke: #ff0000" d="M000 000" transform="scale(001)"/></svg>
```

## prints {"mode":"copy"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" xmlns:p="urn:unused"><g style="/* p:Thing */"/><g id="keep" style="/* empty */"/><path fill="#ff0000" style="stroke: #ff0000" d="M000 000" transform="scale(001)"/></svg>
```

## prints {"xml":true,"mode":"minify","shortenSvgNumbers":true,"shortenSvgColors":true,"shortenSvgPathData":true,"removeEmptyElements":true,"removeEmptyAttributes":true,"removeUnusedSvgNamespaces":true,"renderEmbeddedSource":"builtin"}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><g id="keep"/><path fill="red" style="stroke:red" d="M0 0" transform="scale(1)"/></svg>
```

## prints {"print":"processAsync","xml":true,"mode":"minify","shortenSvgNumbers":true,"shortenSvgColors":true,"shortenSvgPathData":true,"removeEmptyElements":true,"removeEmptyAttributes":true,"removeUnusedSvgNamespaces":true,"renderEmbeddedSource":"builtin"}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><g id="keep"/><path fill="red" style="stroke:red" d="M0 0" transform="scale(1)"/></svg>
```
