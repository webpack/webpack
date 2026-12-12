## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" attr[40,49|51,79|50,51|79,80]" open[0,81|1,4] attr[87,89|91,95|90,91|95,96]" attr[97,98|100,106|99,100|106,107]" open[81,109|82,86|107,108]/ attr[114,122|124,129|123,124|129,130]" open[109,132|110,113|130,131]/ close[132,138|134,137] text[138,139] end=139
```

## parses: tree

```
Document[0,139]
  childNodes: Element[0,138] name="svg" name[1,4] content[81,132] startTag[0,81] endTag[132,138]
    attributes[0]: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    attributes[1]: Attribute[40,80] name="xmlns:uwu" value="http://www.w3.org/1999/xlink" name[40,49] value[51,79]
    childNodes[0]: Element[81,109] name="path" selfClosing name[82,86] content[109,109] startTag[81,109]
      attributes[0]: Attribute[87,96] name="id" value="long" name[87,89] value[91,95]
      attributes[1]: Attribute[97,107] name="d" value="M1 1h1" name[97,98] value[100,106]
    childNodes[1]: Element[109,132] name="use" selfClosing name[110,113] content[132,132] startTag[109,132]
      attributes: Attribute[114,130] name="uwu:href" value="#long" name[114,122] value[124,129]
```

## prints {"mode":"beautify"}: code

```
<svg
  xmlns="http://www.w3.org/2000/svg" xmlns:uwu="http://www.w3.org/1999/xlink"
><path id="long" d="M1 1h1"/><use uwu:href="#long"/></svg>
```

## prints {"mode":"minify","collapseWhitespace":true,"cleanupSvgIds":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg" xmlns:uwu="http://www.w3.org/1999/xlink"><path id="a" d="M1 1h1"/><use uwu:href="#a"/></svg>
```

## prints {"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" xmlns:uwu="http://www.w3.org/1999/xlink"><path id="long" d="M1 1h1"/><use uwu:href="#long"/></svg>
```

## prints {"mode":"copy"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" xmlns:uwu="http://www.w3.org/1999/xlink"><path id="long" d="M1 1h1"/><use uwu:href="#long"/></svg>

```
