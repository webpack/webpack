## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" attr[40,49|51,79|50,51|79,80]" attr[81,88|90,101|89,90|101,102]" attr[103,110|112,115|111,112|115,116]" open[0,117|1,4] text[117,120] attr[123,127|129,208|128,129|208,209]" open[120,210|121,122] text[210,215] attr[221,222|224,226|223,224|226,227]" open[215,228|216,220] text[228,231] close[231,238|233,237] text[238,241] close[241,245|243,244] text[245,248] attr[251,259|261,351|260,261|351,352]" open[248,353|249,250] text[353,358] attr[364,365|367,369|366,367|369,370]" open[358,371|359,363] text[371,374] close[374,381|376,380] text[381,384] close[384,388|386,387] text[388,389] close[389,395|391,394] text[395,396] end=396
```

## parses: tree

```
Document[0,396]
  childNodes: Element[0,395] name="svg" name[1,4] content[117,389] startTag[0,117] endTag[389,395]
    attributes[0]: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    attributes[1]: Attribute[40,80] name="xmlns:uwu" value="http://www.w3.org/1999/xlink" name[40,49] value[51,79]
    attributes[2]: Attribute[81,102] name="viewBox" value="0 0 100 100" name[81,88] value[90,101]
    attributes[3]: Attribute[103,116] name="version" value="1.1" name[103,110] value[112,115]
    childNodes[0]: Text[117,120] value="\n  "
    childNodes[1]: Element[120,245] name="a" name[121,122] content[210,241] startTag[120,210] endTag[241,245]
      attributes: Attribute[123,209] name="href" value="JAVASCRIPT:(() => { alert('Default namespace with uppercase URI scheme.') })();" name[123,127] value[129,208]
      childNodes[0]: Text[210,215] value="\n    "
      childNodes[1]: Element[215,238] name="text" name[216,220] content[228,231] startTag[215,228] endTag[231,238]
        attributes: Attribute[221,227] name="y" value="20" name[221,222] value[224,226]
        childNodes: Text[228,231] value="uwu"
      childNodes[2]: Text[238,241] value="\n  "
    childNodes[2]: Text[245,248] value="\n  "
    childNodes[3]: Element[248,388] name="a" name[249,250] content[353,384] startTag[248,353] endTag[384,388]
      attributes: Attribute[251,352] name="uwu:href" value="JavaScript:(() => { alert('Explicit/prefixed namespace with mixed-case URI scheme.') })();" name[251,259] value[261,351]
      childNodes[0]: Text[353,358] value="\n    "
      childNodes[1]: Element[358,381] name="text" name[359,363] content[371,374] startTag[358,371] endTag[374,381]
        attributes: Attribute[364,370] name="y" value="30" name[364,365] value[367,369]
        childNodes: Text[371,374] value="uwu"
      childNodes[2]: Text[381,384] value="\n  "
    childNodes[4]: Text[388,389] value="\n"
```

## prints {"mode":"beautify"}: code

```
<svg
  xmlns="http://www.w3.org/2000/svg" xmlns:uwu="http://www.w3.org/1999/xlink"
  viewBox="0 0 100 100" version="1.1"
>
  <a
  href="JAVASCRIPT:(() => { alert('Default namespace with uppercase URI scheme.') })();"
>
    <text y="20">uwu</text>
  </a>
  <a
  uwu:href="JavaScript:(() => { alert('Explicit/prefixed namespace with mixed-case URI scheme.') })();"
>
    <text y="30">uwu</text>
  </a>
</svg>
```

## prints {"mode":"minify","collapseWhitespace":true,"cleanupSvgStructure":true,"sortAttributes":true}: code

```
<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" xmlns:uwu="http://www.w3.org/1999/xlink"><a href="JAVASCRIPT:(() => { alert('Default namespace with uppercase URI scheme.') })();"><text y="20">uwu</text></a><a uwu:href="JavaScript:(() => { alert('Explicit/prefixed namespace with mixed-case URI scheme.') })();"><text y="30">uwu</text></a></svg>
```

## prints {"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" xmlns:uwu="http://www.w3.org/1999/xlink" viewBox="0 0 100 100" version="1.1">
  <a href="JAVASCRIPT:(() => { alert('Default namespace with uppercase URI scheme.') })();">
    <text y="20">uwu</text>
  </a>
  <a uwu:href="JavaScript:(() => { alert('Explicit/prefixed namespace with mixed-case URI scheme.') })();">
    <text y="30">uwu</text>
  </a>
</svg>
```

## prints {"mode":"copy"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" xmlns:uwu="http://www.w3.org/1999/xlink" viewBox="0 0 100 100" version="1.1">
  <a href="JAVASCRIPT:(() => { alert('Default namespace with uppercase URI scheme.') })();">
    <text y="20">uwu</text>
  </a>
  <a uwu:href="JavaScript:(() => { alert('Explicit/prefixed namespace with mixed-case URI scheme.') })();">
    <text y="30">uwu</text>
  </a>
</svg>

```
