## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" attr[40,47|49,60|48,49|60,61]" open[0,62|1,4] text[62,65] open[65,73|66,72] text[73,78] attr[81,97|99,147|98,99|147,148]" open[78,150|79,80|148,149]/ text[150,155] attr[158,167|169,184|168,169|184,185]" attr[186,190|192,249|191,192|249,250]" attr[251,257|259,265|258,259|265,266]" open[155,267|156,157] text[267,274] attr[280,291|293,299|292,293|299,300]" attr[301,310|312,316|311,312|316,317]" attr[318,319|321,324|320,321|324,325]" attr[326,327|329,333|328,329|333,334]" open[274,335|275,279] text[335,371] close[371,378|373,377] text[378,383] close[383,387|385,386] text[387,390] close[390,399|392,398] text[399,400] close[400,406|402,405] text[406,407] end=407
```

## parses: tree

```
Document[0,407]
  childNodes: Element[0,406] name="svg" name[1,4] content[62,400] startTag[0,62] endTag[400,406]
    attributes[0]: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    attributes[1]: Attribute[40,61] name="viewBox" value="0 0 462 352" name[40,47] value[49,60]
    childNodes[0]: Text[62,65] value="\n  "
    childNodes[1]: Element[65,399] name="switch" name[66,72] content[73,390] startTag[65,73] endTag[390,399]
      childNodes[0]: Text[73,78] value="\n    "
      childNodes[1]: Element[78,150] name="g" selfClosing name[79,80] content[150,150] startTag[78,150]
        attributes: Attribute[81,148] name="requiredFeatures" value="http://www.w3.org/TR/SVG11/feature#Extensibility" name[81,97] value[99,147]
      childNodes[2]: Text[150,155] value="\n    "
      childNodes[3]: Element[155,387] name="a" name[156,157] content[267,383] startTag[155,267] endTag[383,387]
        attributes[0]: Attribute[158,185] name="transform" value="translate(0,-5)" name[158,167] value[169,184]
        attributes[1]: Attribute[186,250] name="href" value="https://www.diagrams.net/doc/faq/svg-export-text-problems" name[186,190] value[192,249]
        attributes[2]: Attribute[251,266] name="target" value="_blank" name[251,257] value[259,265]
        childNodes[0]: Text[267,274] value="\n      "
        childNodes[1]: Element[274,378] name="text" name[275,279] content[335,371] startTag[274,335] endTag[371,378]
          attributes[0]: Attribute[280,300] name="text-anchor" value="middle" name[280,291] value[293,299]
          attributes[1]: Attribute[301,317] name="font-size" value="10px" name[301,310] value[312,316]
          attributes[2]: Attribute[318,325] name="x" value="50%" name[318,319] value[321,324]
          attributes[3]: Attribute[326,334] name="y" value="100%" name[326,327] value[329,333]
          childNodes: Text[335,371] value="Viewer does not support full SVG 1.1"
        childNodes[2]: Text[378,383] value="\n    "
      childNodes[4]: Text[387,390] value="\n  "
    childNodes[2]: Text[399,400] value="\n"
```

## prints {"mode":"beautify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 462 352">
  <switch>
    <g requiredFeatures="http://www.w3.org/TR/SVG11/feature#Extensibility"/>
    <a
  transform="translate(0,-5)"
  href="https://www.diagrams.net/doc/faq/svg-export-text-problems"
  target="_blank"
>
      <text text-anchor="middle" font-size="10px" x="50%" y="100%">Viewer does not support full SVG 1.1</text>
    </a>
  </switch>
</svg>
```

## prints {"mode":"minify","collapseWhitespace":true,"shortenSvgNumbers":true,"sortAttributes":true}: code

```
<svg viewBox="0 0 462 352" xmlns="http://www.w3.org/2000/svg"><switch>
    <g requiredFeatures="http://www.w3.org/TR/SVG11/feature#Extensibility"/>
    <a href="https://www.diagrams.net/doc/faq/svg-export-text-problems" target="_blank" transform="translate(0,-5)">
      <text font-size="10" text-anchor="middle" x="50%" y="100%">Viewer does not support full SVG 1.1</text>
    </a>
  </switch></svg>
```

## prints {"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 462 352">
  <switch>
    <g requiredFeatures="http://www.w3.org/TR/SVG11/feature#Extensibility"/>
    <a transform="translate(0,-5)" href="https://www.diagrams.net/doc/faq/svg-export-text-problems" target="_blank">
      <text text-anchor="middle" font-size="10px" x="50%" y="100%">Viewer does not support full SVG 1.1</text>
    </a>
  </switch>
</svg>
```

## prints {"mode":"copy"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 462 352">
  <switch>
    <g requiredFeatures="http://www.w3.org/TR/SVG11/feature#Extensibility"/>
    <a transform="translate(0,-5)" href="https://www.diagrams.net/doc/faq/svg-export-text-problems" target="_blank">
      <text text-anchor="middle" font-size="10px" x="50%" y="100%">Viewer does not support full SVG 1.1</text>
    </a>
  </switch>
</svg>

```
