## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" attr[40,51|53,81|52,53|81,82]" open[0,83|1,4] text[83,85] attr[91,93|95,96|94,95|96,97]" attr[98,99|101,107|100,101|107,108]" open[85,110|86,90|108,109]/ text[110,112] attr[117,127|129,131|128,129|131,132]" open[112,134|113,116|132,133]/ text[134,135] close[135,141|137,140] text[141,142] end=142
```

## parses: tree

```
Document[0,142]
  childNodes: Element[0,141] name="svg" name[1,4] content[83,135] startTag[0,83] endTag[135,141]
    attributes[0]: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    attributes[1]: Attribute[40,82] name="xmlns:xlink" value="http://www.w3.org/1999/xlink" name[40,51] value[53,81]
    childNodes[0]: Text[83,85] value="\n\t"
    childNodes[1]: Element[85,110] name="path" selfClosing name[86,90] content[110,110] startTag[85,110]
      attributes[0]: Attribute[91,97] name="id" value="p" name[91,93] value[95,96]
      attributes[1]: Attribute[98,108] name="d" value="M0 0h1" name[98,99] value[101,107]
    childNodes[2]: Text[110,112] value="\n\t"
    childNodes[3]: Element[112,134] name="use" selfClosing name[113,116] content[134,134] startTag[112,134]
      attributes: Attribute[117,132] name="xlink:href" value="#p" name[117,127] value[129,131]
    childNodes[4]: Text[134,135] value="\n"
```

## prints {"mode":"beautify"}: code

```
<svg
  xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink"
>
	<path id="p" d="M0 0h1"/>
	<use xlink:href="#p"/>
</svg>
```

## prints {"mode":"minify","collapseWhitespace":true,"removeSvgXlink":true,"removeUnusedSvgNamespaces":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><path id="p" d="M0 0h1"/><use href="#p"/></svg>
```

## prints {"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
	<path id="p" d="M0 0h1"/>
	<use xlink:href="#p"/>
</svg>
```

## prints {"mode":"copy"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
	<path id="p" d="M0 0h1"/>
	<use xlink:href="#p"/>
</svg>

```
