## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" open[0,40|1,4] attr[46,48|50,51|49,50|51,52]" attr[53,54|56,72|55,56|72,73]" open[40,75|41,45|73,74]/ attr[84,88|90,92|89,90|92,93]" attr[94,107|109,110|108,109|110,111]" attr[112,114|116,120|115,116|120,121]" error[122,122]:eof-in-tag open[75,122|76,83] end=122
```

## parses: tree

```
Document[0,122]
  childNodes: Element[0,122] name="svg" name[1,4] content[40,122] startTag[0,40]
    attributes: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    childNodes: Element[40,75] name="path" selfClosing name[41,45] content[75,75] startTag[40,75]
      attributes[0]: Attribute[46,52] name="id" value="a" name[46,48] value[50,51]
      attributes[1]: Attribute[53,73] name="d" value="M010 020L010 030" name[53,54] value[56,72]
```

## parses: errors

```
error[122,122]:eof-in-tag
```

## prints {"mode":"beautify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><path id="a" d="M010 020L010 030"/></svg>
```

## prints {"mode":"copy"}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><path id="a" d="M010 020L010 030"/><animate href="#a" attributeName="d" to="M1 1"/
```

## prints {"mode":"minify","shortenSvgPathData":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><path id="a" d="M10 20v10"/></svg>
```
