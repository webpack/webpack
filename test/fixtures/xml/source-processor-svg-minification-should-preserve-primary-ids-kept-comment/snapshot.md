## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" open[0,40|1,4] attr[48,50|52,53|51,52|53,54]" attr[55,61|63,72|62,63|72,73]" open[40,75|41,47|73,74]/ comment[75,88|79,85|75,79]<!-- attr[96,98|100,101|99,100|101,102]" open[88,104|89,95|102,103]/ attr[110,112|114,116|113,114|116,117]" attr[118,120|122,124|121,122|124,125]" attr[126,128|130,132|129,130|132,133]" attr[134,136|138,140|137,138|140,141]" open[104,143|105,109|141,142]/ close[143,149|145,148] end=149
```

## parses: tree

```
Document[0,149]
  childNodes: Element[0,149] name="svg" name[1,4] content[40,143] startTag[0,40] endTag[143,149]
    attributes: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    childNodes[0]: Element[40,75] name="symbol" selfClosing name[41,47] content[75,75] startTag[40,75]
      attributes[0]: Attribute[48,54] name="id" value="z" name[48,50] value[52,53]
      attributes[1]: Attribute[55,73] name="xml:id" value="secondary" name[55,61] value[63,72]
    childNodes[1]: Comment[75,88] value=" keep "
    childNodes[2]: Element[88,104] name="symbol" selfClosing name[89,95] content[104,104] startTag[88,104]
      attributes: Attribute[96,102] name="id" value="a" name[96,98] value[100,101]
    childNodes[3]: Element[104,143] name="line" selfClosing name[105,109] content[143,143] startTag[104,143]
      attributes[0]: Attribute[110,117] name="x1" value="10" name[110,112] value[114,116]
      attributes[1]: Attribute[118,125] name="y1" value="20" name[118,120] value[122,124]
      attributes[2]: Attribute[126,133] name="x2" value="10" name[126,128] value[130,132]
      attributes[3]: Attribute[134,141] name="y2" value="30" name[134,136] value[138,140]
```

## prints {"mode":"beautify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><symbol id="z" xml:id="secondary"/><!-- keep --><symbol id="a"/><line x1="10" y1="20" x2="10" y2="30"/></svg>
```

## prints {"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><symbol id="z" xml:id="secondary"/><symbol id="a"/><line x1="10" y1="20" x2="10" y2="30"/></svg>
```

## prints {"mode":"minify","sortSvgSymbols":true,"convertSvgShapes":true,"transforms":{"comments":"all"},"xml":false}: code

```
<svg xmlns=http://www.w3.org/2000/svg><symbol id=z xml:id=secondary /><!-- keep --><symbol id=a /><line x1=10 y1=20 x2=10 y2=30 /></svg>
```

## prints {"mode":"minify","transforms":{"comments":"all"},"xml":false}: code

```
<svg xmlns=http://www.w3.org/2000/svg><symbol id=z xml:id=secondary /><!-- keep --><symbol id=a /><line x1=10 y1=20 x2=10 y2=30 /></svg>
```
