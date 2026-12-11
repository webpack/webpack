## tokenizes: tokens

```
doctype[0,59|10,13|-1,-1|-1,-1|15,57] text[59,60] attr[65,70|72,98|71,72|98,99]" open[60,100|61,64] text[100,101] attr[107,108|110,119|109,110|119,120]" open[101,122|102,106|120,121]/ text[122,123] close[123,129|125,128] text[129,130] end=130
```

## parses: tree

```
Document[0,130]
  childNodes[0]: Doctype[0,59] name="svg"
  childNodes[1]: Element[60,129] name="svg" name[61,64] content[100,123] startTag[60,100] endTag[123,129]
    attributes: Attribute[65,99] name="xmlns" value="http://www.w3.org/2000/svg" name[65,70] value[72,98]
    childNodes[0]: Text[100,101] value="\n"
    childNodes[1]: Element[101,122] name="path" selfClosing name[102,106] content[122,122] startTag[101,122]
      attributes: Attribute[107,120] name="d" value="M0-1l-1-1" name[107,108] value[110,119]
    childNodes[2]: Text[122,123] value="\n"
```

## prints {"mode":"beautify"}: code

```
<!DOCTYPE svg [<!ATTLIST path d CDATA #FIXED "M0-1l-1-1">]><svg xmlns="http://www.w3.org/2000/svg">
<path d="M0-1l-1-1"/>
</svg>
```

## prints {"mode":"minify","collapseWhitespace":true,"shortenSvgPathData":true}: code

```
<!DOCTYPE svg [<!ATTLIST path d CDATA #FIXED "M0-1l-1-1">]><svg xmlns="http://www.w3.org/2000/svg"><path d="M0-1l-1-1"/></svg>
```

## prints {"mode":"minify","collapseWhitespace":true,"shortenSvgNumbers":true,"shortenSvgPathData":true,"svgPrecision":1}: code

```
<!DOCTYPE svg [<!ATTLIST path d CDATA #FIXED "M0-1l-1-1">]><svg xmlns="http://www.w3.org/2000/svg"><path d="M0-1l-1-1"/></svg>
```

## prints {"mode":"copy"}: code

```
<!DOCTYPE svg [<!ATTLIST path d CDATA #FIXED "M0-1l-1-1">]>
<svg xmlns="http://www.w3.org/2000/svg">
<path d="M0-1l-1-1"/>
</svg>

```
