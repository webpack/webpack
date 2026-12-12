## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" attr[40,45|47,91|46,47|91,92]" open[0,93|1,4] attr[99,104|106,107|105,106|107,108]" attr[109,115|117,118|116,117|118,119]" open[93,121|94,98|119,120]/ close[121,127|123,126] text[127,128] end=128
```

## parses: tree

```
Document[0,128]
  childNodes: Element[0,127] name="svg" name[1,4] content[93,121] startTag[0,93] endTag[121,127]
    attributes[0]: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    attributes[1]: Attribute[40,92] name="style" value="enable-background:new 0 0 100 100;opacity:.5" name[40,45] value[47,91]
    childNodes: Element[93,121] name="rect" selfClosing name[94,98] content[121,121] startTag[93,121]
      attributes[0]: Attribute[99,108] name="width" value="1" name[99,104] value[106,107]
      attributes[1]: Attribute[109,119] name="height" value="1" name[109,115] value[117,118]
```

## prints {"mode":"beautify"}: code

```
<svg
  xmlns="http://www.w3.org/2000/svg"
  style="enable-background:new 0 0 100 100;opacity:.5"
><rect width="1" height="1"/></svg>
```

## prints {"mode":"minify","collapseWhitespace":true,"cleanupSvgStructure":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg" style="opacity:.5"><rect width="1" height="1"/></svg>
```

## prints {"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" style="enable-background:new 0 0 100 100;opacity:.5"><rect width="1" height="1"/></svg>
```

## prints {"mode":"copy"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" style="enable-background:new 0 0 100 100;opacity:.5"><rect width="1" height="1"/></svg>

```
