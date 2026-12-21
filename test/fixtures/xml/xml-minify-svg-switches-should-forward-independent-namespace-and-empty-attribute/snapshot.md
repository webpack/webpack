## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" attr[40,52|54,64|53,54|64,65]" open[0,66|1,4] attr[69,74|76,76|75,76|76,77]" attr[78,80|82,82|81,82|82,83]" attr[84,89|91,102|90,91|102,103]" open[66,105|67,68|103,104]/ close[105,111|107,110] end=111
```

## parses: tree

```
Document[0,111]
  childNodes: Element[0,111] name="svg" name[1,4] content[66,105] startTag[0,66] endTag[105,111]
    attributes[0]: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    attributes[1]: Attribute[40,65] name="xmlns:unused" value="urn:unused" name[40,52] value[54,64]
    childNodes: Element[66,105] name="g" selfClosing name[67,68] content[105,105] startTag[66,105]
      attributes[0]: Attribute[69,77] name="class" name[69,74] value[76,76]
      attributes[1]: Attribute[78,83] name="id" name[78,80] value[82,82]
      attributes[2]: Attribute[84,103] name="style" value="/* empty */" name[84,89] value[91,102]
```

## prints {"mode":"beautify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" xmlns:unused="urn:unused"><g class="" id="" style="/* empty */"/></svg>
```

## prints {"removeUnusedNamespaces":false,"removeEmptyAttributes":false,"print":"xmlMinify","minimizer":{"asset":"image.svg"}}: code

```
<svg xmlns="http://www.w3.org/2000/svg" xmlns:unused="urn:unused"><g class="" id="" style=""/></svg>
```

## prints {"removeUnusedNamespaces":false,"removeEmptyAttributes":true,"print":"xmlMinify","minimizer":{"asset":"image.svg"}}: code

```
<svg xmlns="http://www.w3.org/2000/svg" xmlns:unused="urn:unused"><g/></svg>
```

## prints {"removeUnusedNamespaces":true,"removeEmptyAttributes":false,"print":"xmlMinify","minimizer":{"asset":"image.svg"}}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><g class="" id="" style=""/></svg>
```

## prints {"removeUnusedNamespaces":true,"removeEmptyAttributes":true,"print":"xmlMinify","minimizer":{"asset":"image.svg"}}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><g/></svg>
```
