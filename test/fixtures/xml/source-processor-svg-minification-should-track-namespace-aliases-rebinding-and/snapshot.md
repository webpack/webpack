## tokenizes: tokens

```
attr[7,14|16,42|15,16|42,43]" attr[44,51|53,62|52,53|62,63]" attr[64,71|73,81|72,73|81,82]" open[0,83|1,6] attr[88,95|97,106|96,97|106,107]" attr[108,113|115,130|114,115|130,131]" open[83,133|84,87|131,132]/ attr[138,145|147,155|146,147|155,156]" open[133,157|134,137] open[157,166|158,164|164,165]/ close[166,172|168,171] close[172,180|174,179] end=180
```

## parses: tree

```
Document[0,180]
  childNodes: Element[0,180] name="s:svg" name[1,6] content[83,172] startTag[0,83] endTag[172,180]
    attributes[0]: Attribute[7,43] name="xmlns:s" value="http://www.w3.org/2000/svg" name[7,14] value[16,42]
    attributes[1]: Attribute[44,63] name="xmlns:p" value="urn:outer" name[44,51] value[53,62]
    attributes[2]: Attribute[64,82] name="xmlns:é" value="urn:data" name[64,71] value[73,81]
    childNodes[0]: Element[83,133] name="s:g" selfClosing name[84,87] content[133,133] startTag[83,133]
      attributes[0]: Attribute[88,107] name="xmlns:p" value="urn:inner" name[88,95] value[97,106]
      attributes[1]: Attribute[108,131] name="value" value="p:Thing é:Thing" name[108,113] value[115,130]
    childNodes[1]: Element[133,172] name="s:g" name[134,137] content[157,166] startTag[133,157] endTag[166,172]
      attributes: Attribute[138,156] name="xmlns:s" value="urn:data" name[138,145] value[147,155]
      childNodes: Element[157,166] name="s:item" selfClosing name[158,164] content[166,166] startTag[157,166]
```

## prints {"mode":"beautify"}: code

```
<s:svg
  xmlns:s="http://www.w3.org/2000/svg" xmlns:p="urn:outer" xmlns:é="urn:data"
><s:g xmlns:p="urn:inner" value="p:Thing é:Thing"/><s:g xmlns:s="urn:data"><s:item/></s:g></s:svg>
```

## prints {"mode":"minify"}: code

```
<s:svg xmlns:s="http://www.w3.org/2000/svg" xmlns:p="urn:outer" xmlns:é="urn:data"><s:g xmlns:p="urn:inner" value="p:Thing é:Thing"/><s:g xmlns:s="urn:data"><s:item/></s:g></s:svg>
```

## prints {"mode":"copy"}: code

```
<s:svg xmlns:s="http://www.w3.org/2000/svg" xmlns:p="urn:outer" xmlns:é="urn:data"><s:g xmlns:p="urn:inner" value="p:Thing é:Thing"/><s:g xmlns:s="urn:data"><s:item/></s:g></s:svg>
```

## prints {"mode":"minify","removeUnusedSvgNamespaces":true}: code

```
<s:svg xmlns:s="http://www.w3.org/2000/svg" xmlns:é="urn:data"><s:g xmlns:p="urn:inner" value="p:Thing é:Thing"/><s:g xmlns:s="urn:data"><s:item/></s:g></s:svg>
```
