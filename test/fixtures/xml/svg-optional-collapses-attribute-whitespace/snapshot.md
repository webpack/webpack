## tokenizes: tokens

```
attr[5,10|12,43|11,12|43,44]" attr[45,50|52,62|51,52|62,63]" attr[64,70|72,77|71,72|77,78]" attr[79,85|87,90|86,87|90,91]" open[0,92|1,4] text[92,94] attr[100,105|107,110|106,107|110,111]" attr[112,118|120,121|119,120|121,122]" open[94,124|95,99|122,123]/ text[124,125] close[125,131|127,130] text[131,132] end=132
```

## parses: tree

```
Document[0,132]
  childNodes: Element[0,131] name="svg" name[1,4] content[92,125] startTag[0,92] endTag[125,131]
    attributes[0]: Attribute[5,44] name="xmlns" value="  http://www.w3.org/2000/svg   " name[5,10] value[12,43]
    attributes[1]: Attribute[45,63] name="class" value="  a    b  " name[45,50] value[52,62]
    attributes[2]: Attribute[64,78] name="points" value="1   2" name[64,70] value[72,77]
    attributes[3]: Attribute[79,91] name="data-x" value="a b" name[79,85] value[87,90]
    childNodes[0]: Text[92,94] value="\n\t"
    childNodes[1]: Element[94,124] name="rect" selfClosing name[95,99] content[124,124] startTag[94,124]
      attributes[0]: Attribute[100,111] name="width" value=" 1 " name[100,105] value[107,110]
      attributes[1]: Attribute[112,122] name="height" value="1" name[112,118] value[120,121]
    childNodes[2]: Text[124,125] value="\n"
```

## prints {"mode":"beautify"}: code

```
<svg xmlns="  http://www.w3.org/2000/svg
  " class="  a    b  " points="1   2" data-x="a	b">
	<rect width=" 1 " height="1"/>
</svg>
```

## prints {"mode":"minify"}: code

```
<svg xmlns="  http://www.w3.org/2000/svg   " class="  a    b  " points="1   2" data-x="a b">
	<rect width=" 1 " height="1"/>
</svg>
```

## prints {"mode":"minify","collapseWhitespace":true,"collapseSvgAttributeWhitespace":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg" class="a b" points="1 2" data-x="a b"><rect width="1" height="1"/></svg>
```

## prints {"mode":"minify","collapseWhitespace":true}: code

```
<svg xmlns="  http://www.w3.org/2000/svg   " class="  a    b  " points="1   2" data-x="a b">
	<rect width=" 1 " height="1"/>
</svg>
```

## prints {"mode":"copy"}: code

```
<svg xmlns="  http://www.w3.org/2000/svg
  " class="  a    b  " points="1   2" data-x="a	b">
	<rect width=" 1 " height="1"/>
</svg>

```
