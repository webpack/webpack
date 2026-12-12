## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" open[0,40|1,4] text[40,42] open[42,49|43,48] text[49,73] close[73,81|75,80] text[81,83] attr[89,94|96,97|95,96|97,98]" attr[99,100|102,108|101,102|108,109]" open[83,111|84,88|109,110]/ text[111,112] close[112,118|114,117] text[118,119] end=119
```

## parses: tree

```
Document[0,119]
  childNodes: Element[0,118] name="svg" name[1,4] content[40,112] startTag[0,40] endTag[112,118]
    attributes: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    childNodes[0]: Text[40,42] value="\n\t"
    childNodes[1]: Element[42,81] name="style" name[43,48] content[49,73] startTag[42,49] endTag[73,81]
      childNodes: Text[49,73] value="path/**/.a { fill: red }"
    childNodes[2]: Text[81,83] value="\n\t"
    childNodes[3]: Element[83,111] name="path" selfClosing name[84,88] content[111,111] startTag[83,111]
      attributes[0]: Attribute[89,98] name="class" value="a" name[89,94] value[96,97]
      attributes[1]: Attribute[99,109] name="d" value="M0 0h1" name[99,100] value[102,108]
    childNodes[4]: Text[111,112] value="\n"
```

## prints {"mode":"beautify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
	<style>path/**/.a { fill: red }</style>
	<path class="a" d="M0 0h1"/>
</svg>
```

## prints {"mode":"minify","collapseWhitespace":true,"inlineSvgStyles":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><style>path/**/.a { fill: red }</style><path class="a" d="M0 0h1"/></svg>
```

## prints {"mode":"copy"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
	<style>path/**/.a { fill: red }</style>
	<path class="a" d="M0 0h1"/>
</svg>

```
