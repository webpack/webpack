## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" attr[40,49|51,64|50,51|64,65]" open[0,66|1,4] attr[72,74|76,80|75,76|80,81]" attr[82,83|85,91|84,85|91,92]" open[66,94|67,71|92,93]/ attr[99,107|109,114|108,109|114,115]" open[94,117|95,98|115,116]/ attr[123,128|130,131|129,130|131,132]" attr[133,139|141,142|140,141|142,143]" attr[144,148|150,154|149,150|154,155]" open[117,157|118,122|155,156]/ close[157,163|159,162] text[163,164] end=164
```

## parses: tree

```
Document[0,164]
  childNodes: Element[0,163] name="svg" name[1,4] content[66,157] startTag[0,66] endTag[157,163]
    attributes[0]: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    attributes[1]: Attribute[40,65] name="xmlns:uwu" value="urn:not-xlink" name[40,49] value[51,64]
    childNodes[0]: Element[66,94] name="path" selfClosing name[67,71] content[94,94] startTag[66,94]
      attributes[0]: Attribute[72,81] name="id" value="long" name[72,74] value[76,80]
      attributes[1]: Attribute[82,92] name="d" value="M1 1h1" name[82,83] value[85,91]
    childNodes[1]: Element[94,117] name="use" selfClosing name[95,98] content[117,117] startTag[94,117]
      attributes: Attribute[99,115] name="uwu:href" value="#long" name[99,107] value[109,114]
    childNodes[2]: Element[117,157] name="rect" selfClosing name[118,122] content[157,157] startTag[117,157]
      attributes[0]: Attribute[123,132] name="width" value="1" name[123,128] value[130,131]
      attributes[1]: Attribute[133,143] name="height" value="1" name[133,139] value[141,142]
      attributes[2]: Attribute[144,155] name="fill" value="#abc" name[144,148] value[150,154]
```

## prints {"xml":true,"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" xmlns:uwu="urn:not-xlink"><path id="long" d="M1 1h1"/><use uwu:href="#long"/><rect width="1" height="1" fill="#abc"/></svg>
```

## prints {"xml":true,"mode":"minify","collapseWhitespace":true,"cleanupSvgIds":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg" xmlns:uwu="urn:not-xlink"><path id="long" d="M1 1h1"/><use uwu:href="#long"/><rect width="1" height="1" fill="#abc"/></svg>
```
