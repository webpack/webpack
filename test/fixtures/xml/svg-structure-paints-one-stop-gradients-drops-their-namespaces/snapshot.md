## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" attr[40,51|53,81|52,53|81,82]" attr[83,90|92,97|91,92|97,98]" open[0,99|1,4] text[99,101] attr[117,119|121,122|120,121|122,123]" open[101,124|102,116] attr[130,135|137,155|136,137|155,156]" open[124,158|125,129|156,157]/ close[158,175|160,174] text[175,177] attr[193,195|197,198|196,197|198,199]" attr[200,210|212,214|211,212|214,215]" attr[216,222|224,228|223,224|228,229]" open[177,231|178,192|229,230]/ text[231,233] attr[239,244|246,249|245,246|249,250]" attr[251,257|259,262|258,259|262,263]" attr[264,268|270,277|269,270|277,278]" open[233,280|234,238|278,279]/ text[280,281] close[281,287|283,286] text[287,288] end=288
```

## parses: tree

```
Document[0,288]
  childNodes: Element[0,287] name="svg" name[1,4] content[99,281] startTag[0,99] endTag[281,287]
    attributes[0]: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    attributes[1]: Attribute[40,82] name="xmlns:xlink" value="http://www.w3.org/1999/xlink" name[40,51] value[53,81]
    attributes[2]: Attribute[83,98] name="xmlns:x" value="urn:x" name[83,90] value[92,97]
    childNodes[0]: Text[99,101] value="\n\t"
    childNodes[1]: Element[101,175] name="linearGradient" name[102,116] content[124,158] startTag[101,124] endTag[158,175]
      attributes: Attribute[117,123] name="id" value="a" name[117,119] value[121,122]
      childNodes: Element[124,158] name="stop" selfClosing name[125,129] content[158,158] startTag[124,158]
        attributes: Attribute[130,156] name="style" value="stop-color:#a8c4cc" name[130,135] value[137,155]
    childNodes[2]: Text[175,177] value="\n\t"
    childNodes[3]: Element[177,231] name="linearGradient" selfClosing name[178,192] content[231,231] startTag[177,231]
      attributes[0]: Attribute[193,199] name="id" value="b" name[193,195] value[197,198]
      attributes[1]: Attribute[200,215] name="xlink:href" value="#a" name[200,210] value[212,214]
      attributes[2]: Attribute[216,229] name="x:note" value="kept" name[216,222] value[224,228]
    childNodes[4]: Text[231,233] value="\n\t"
    childNodes[5]: Element[233,280] name="rect" selfClosing name[234,238] content[280,280] startTag[233,280]
      attributes[0]: Attribute[239,250] name="width" value="150" name[239,244] value[246,249]
      attributes[1]: Attribute[251,263] name="height" value="150" name[251,257] value[259,262]
      attributes[2]: Attribute[264,278] name="fill" value="url(#b)" name[264,268] value[270,277]
    childNodes[6]: Text[280,281] value="\n"
```

## prints {"mode":"beautify"}: code

```
<svg
  xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink"
  xmlns:x="urn:x"
>
	<linearGradient id="a"><stop style="stop-color:#a8c4cc"/></linearGradient>
	<linearGradient id="b" xlink:href="#a" x:note="kept"/>
	<rect width="150" height="150" fill="url(#b)"/>
</svg>
```

## prints {"mode":"minify","sortAttributes":true,"removeUnusedSvgNamespaces":true,"collapseWhitespace":true,"shortenSvgColors":true,"removeEmptyElements":true,"cleanupSvgStructure":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><rect fill="#a8c4cc" height="150" width="150"/></svg>
```

## prints {"mode":"minify","collapseWhitespace":false,"cleanupSvgStructure":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" xmlns:x="urn:x">
	
	
	<rect width="150" height="150" fill="#a8c4cc"/>
</svg>
```

## prints {"mode":"minify","sortAttributes":true,"removeUnusedSvgNamespaces":true,"collapseWhitespace":true,"shortenSvgColors":true,"cleanupSvgStructure":true,"renderEmbeddedSource":"builtin"}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><rect fill="#a8c4cc" height="150" width="150"/></svg>
```

## prints {"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" xmlns:x="urn:x">
	<linearGradient id="a"><stop style="stop-color:#a8c4cc"/></linearGradient>
	<linearGradient id="b" xlink:href="#a" x:note="kept"/>
	<rect width="150" height="150" fill="url(#b)"/>
</svg>
```

## prints {"mode":"copy"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" xmlns:x="urn:x">
	<linearGradient id="a"><stop style="stop-color:#a8c4cc"/></linearGradient>
	<linearGradient id="b" xlink:href="#a" x:note="kept"/>
	<rect width="150" height="150" fill="url(#b)"/>
</svg>

```
