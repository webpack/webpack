## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" open[0,40|1,4] attr[46,47|49,155|48,49|155,156]" open[40,158|41,45|156,157]/ close[158,164|160,163] end=164
```

## parses: tree

```
Document[0,164]
  childNodes: Element[0,164] name="svg" name[1,4] content[40,158] startTag[0,40] endTag[158,164]
    attributes: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    childNodes: Element[40,158] name="path" selfClosing name[41,45] content[158,158] startTag[40,158]
      attributes: Attribute[46,156] name="d" value="M000.00,000.00 0001.00,0002.00L000.500.500A001.00 002.00 0 0110.00 20.00l+09007199254740993.00 -000.00e+03" name[46,47] value[49,155]
```

## prints {"mode":"beautify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><path
  d="M000.00,000.00 0001.00,0002.00L000.500.500A001.00 002.00 0 0110.00 20.00l+09007199254740993.00 -000.00e+03"
/></svg>
```

## prints {"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><path d="M000.00,000.00 0001.00,0002.00L000.500.500A001.00 002.00 0 0110.00 20.00l+09007199254740993.00 -000.00e+03"/></svg>
```

## prints {"mode":"copy"}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><path d="M000.00,000.00 0001.00,0002.00L000.500.500A001.00 002.00 0 0110.00 20.00l+09007199254740993.00 -000.00e+03"/></svg>
```

## prints {"mode":"minify","shortenSvgNumbers":true,"shortenSvgColors":true,"shortenSvgPathData":true,"removeEmptyElements":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><path d="M0 0l1 2-.5-1.5A1 2 0 0110 20h9007199254740993"/></svg>
```
