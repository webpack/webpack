## tokenizes: tokens

```
doctype[0,98|10,13|22,45|48,96|-1,-1] text[98,99] attr[104,109|111,137|110,111|137,138]" open[99,139|100,103] text[139,145] close[145,151|147,150] text[151,152] end=152
```

## parses: tree

```
Document[0,152]
  childNodes[0]: Doctype[0,98] name="svg" publicId[22,45] systemId[48,96]
  childNodes[1]: Element[99,151] name="svg" name[100,103] content[139,145] startTag[99,139] endTag[145,151]
    attributes: Attribute[104,138] name="xmlns" value="http://www.w3.org/2000/svg" name[104,109] value[111,137]
    childNodes: Text[139,145] value="&nbsp;"
```

## prints {"xml":true,"mode":"minify"}: code

```
<!DOCTYPE svg PUBLIC "-//W3C//DTD SVG 1.1//EN" "http://www.w3.org/Graphics/SVG/1.1/DTD/svg11.dtd"><svg xmlns="http://www.w3.org/2000/svg">&nbsp;</svg>
```

## prints {"xml":true,"mode":"minify","collapseWhitespace":true,"removeXmlDoctype":true}: code

```
<!DOCTYPE svg PUBLIC "-//W3C//DTD SVG 1.1//EN" "http://www.w3.org/Graphics/SVG/1.1/DTD/svg11.dtd"><svg xmlns="http://www.w3.org/2000/svg">&nbsp;</svg>
```
