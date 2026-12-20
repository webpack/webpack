## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" attr[40,51|53,81|52,53|81,82]" open[0,83|1,4] text[83,85] attr[91,93|95,96|94,95|96,97]" attr[98,99|101,107|100,101|107,108]" open[85,110|86,90|108,109]/ text[110,112] attr[117,127|129,131|128,129|131,132]" open[112,134|113,116|132,133]/ text[134,136] attr[141,145|147,149|146,147|149,150]" attr[151,161|163,165|162,163|165,166]" open[136,168|137,140|166,167]/ text[168,169] close[169,175|171,174] text[175,176] end=176
```

## parses: tree

```
Document[0,176]
  childNodes: Element[0,175] name="svg" name[1,4] content[83,169] startTag[0,83] endTag[169,175]
    attributes[0]: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    attributes[1]: Attribute[40,82] name="xmlns:xlink" value="http://www.w3.org/1999/xlink" name[40,51] value[53,81]
    childNodes[0]: Text[83,85] value="\n\t"
    childNodes[1]: Element[85,110] name="path" selfClosing name[86,90] content[110,110] startTag[85,110]
      attributes[0]: Attribute[91,97] name="id" value="p" name[91,93] value[95,96]
      attributes[1]: Attribute[98,108] name="d" value="M0 0h1" name[98,99] value[101,107]
    childNodes[2]: Text[110,112] value="\n\t"
    childNodes[3]: Element[112,134] name="use" selfClosing name[113,116] content[134,134] startTag[112,134]
      attributes: Attribute[117,132] name="xlink:href" value="#p" name[117,127] value[129,131]
    childNodes[4]: Text[134,136] value="\n\t"
    childNodes[5]: Element[136,168] name="use" selfClosing name[137,140] content[168,168] startTag[136,168]
      attributes[0]: Attribute[141,150] name="href" value="#p" name[141,145] value[147,149]
      attributes[1]: Attribute[151,166] name="xlink:href" value="#q" name[151,161] value[163,165]
    childNodes[6]: Text[168,169] value="\n"
```

## prints {"mode":"beautify"}: code

```
<svg
  xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink"
>
	<path id="p" d="M0 0h1"/>
	<use xlink:href="#p"/>
	<use href="#p" xlink:href="#q"/>
</svg>
```

## prints {"mode":"minify","collapseWhitespace":true,"removeSvgXlink":true,"removeUnusedSvgNamespaces":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink"><path id="p" d="M0 0h1"/><use href="#p"/><use href="#p" xlink:href="#q"/></svg>
```

## prints {"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
	<path id="p" d="M0 0h1"/>
	<use xlink:href="#p"/>
	<use href="#p" xlink:href="#q"/>
</svg>
```

## prints {"mode":"copy"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
	<path id="p" d="M0 0h1"/>
	<use xlink:href="#p"/>
	<use href="#p" xlink:href="#q"/>
</svg>

```
