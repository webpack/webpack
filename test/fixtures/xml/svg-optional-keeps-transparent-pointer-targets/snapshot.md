## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" open[0,40|1,4] text[40,42] attr[45,49|51,56|50,51|56,57]" open[42,58|43,44] attr[64,69|71,74|70,71|74,75]" attr[76,82|84,87|83,84|87,88]" attr[89,101|103,104|102,103|104,105]" open[58,107|59,63|105,106]/ close[107,111|109,110] text[111,113] attr[119,124|126,129|125,126|129,130]" attr[131,137|139,142|138,139|142,143]" attr[144,156|158,159|157,158|159,160]" open[113,162|114,118|160,161]/ text[162,163] close[163,169|165,168] text[169,170] end=170
```

## parses: tree

```
Document[0,170]
  childNodes: Element[0,169] name="svg" name[1,4] content[40,163] startTag[0,40] endTag[163,169]
    attributes: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    childNodes[0]: Text[40,42] value="\n\t"
    childNodes[1]: Element[42,111] name="a" name[43,44] content[58,107] startTag[42,58] endTag[107,111]
      attributes: Attribute[45,57] name="href" value="/next" name[45,49] value[51,56]
      childNodes: Element[58,107] name="rect" selfClosing name[59,63] content[107,107] startTag[58,107]
        attributes[0]: Attribute[64,75] name="width" value="100" name[64,69] value[71,74]
        attributes[1]: Attribute[76,88] name="height" value="100" name[76,82] value[84,87]
        attributes[2]: Attribute[89,105] name="fill-opacity" value="0" name[89,101] value[103,104]
    childNodes[2]: Text[111,113] value="\n\t"
    childNodes[3]: Element[113,162] name="rect" selfClosing name[114,118] content[162,162] startTag[113,162]
      attributes[0]: Attribute[119,130] name="width" value="100" name[119,124] value[126,129]
      attributes[1]: Attribute[131,143] name="height" value="100" name[131,137] value[139,142]
      attributes[2]: Attribute[144,160] name="fill-opacity" value="0" name[144,156] value[158,159]
    childNodes[4]: Text[162,163] value="\n"
```

## prints {"mode":"beautify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
	<a href="/next"><rect width="100" height="100" fill-opacity="0"/></a>
	<rect width="100" height="100" fill-opacity="0"/>
</svg>
```

## prints {"mode":"minify","collapseWhitespace":true,"removeHiddenSvgElements":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><a href="/next"><rect width="100" height="100" fill-opacity="0"/></a></svg>
```

## prints {"mode":"copy"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
	<a href="/next"><rect width="100" height="100" fill-opacity="0"/></a>
	<rect width="100" height="100" fill-opacity="0"/>
</svg>

```
