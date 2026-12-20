## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" open[0,40|1,4] text[40,41] attr[47,48|50,88|49,50|88,89]" attr[90,99|101,113|100,101|113,114]" open[41,116|42,46|114,115]/ text[116,117] close[117,123|119,122] text[123,124] end=124
```

## parses: tree

```
Document[0,124]
  childNodes: Element[0,123] name="svg" name[1,4] content[40,117] startTag[0,40] endTag[117,123]
    attributes: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    childNodes[0]: Text[40,41] value="\n"
    childNodes[1]: Element[41,116] name="path" selfClosing name[42,46] content[116,116] startTag[41,116]
      attributes[0]: Attribute[47,89] name="d" value="M0 0Q1 0 10 10Q20 20 20 0Q19 -20 30 10" name[47,48] value[50,88]
      attributes[1]: Attribute[90,114] name="transform" value="translate(1)" name[90,99] value[101,113]
    childNodes[2]: Text[116,117] value="\n"
```

## prints {"mode":"beautify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
<path d="M0 0Q1 0 10 10Q20 20 20 0Q19 -20 30 10" transform="translate(1)"/>
</svg>
```

## prints {"mode":"minify","collapseWhitespace":true,"shortenSvgNumbers":true,"shortenSvgPathData":true,"applySvgTransforms":true,"svgPrecision":0}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><path d="m1 0q1 0 10 10 10 10 10-10-1-20 10 10"/></svg>
```

## prints {"mode":"copy"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
<path d="M0 0Q1 0 10 10Q20 20 20 0Q19 -20 30 10" transform="translate(1)"/>
</svg>

```
