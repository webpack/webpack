## tokenizes: tokens

```
attr[5,7|9,13|8,9|13,14]" attr[15,20|22,48|21,22|48,49]" attr[50,57|59,70|58,59|70,71]" open[0,72|1,4] text[72,74] open[74,81|75,80] close[81,89|83,88] text[89,94] open[94,101|95,100] text[101,210] close[210,218|212,217] text[218,223] attr[229,234|236,239|235,236|239,240]" attr[241,247|249,252|248,249|252,253]" attr[254,259|261,264|260,261|264,265]" attr[266,271|273,353|272,273|353,354]" open[223,356|224,228|354,355]/ text[356,357] close[357,363|359,362] text[363,364] end=364
```

## parses: tree

```
Document[0,364]
  childNodes: Element[0,363] name="svg" name[1,4] content[72,357] startTag[0,72] endTag[357,363]
    attributes[0]: Attribute[5,14] name="id" value="test" name[5,7] value[9,13]
    attributes[1]: Attribute[15,49] name="xmlns" value="http://www.w3.org/2000/svg" name[15,20] value[22,48]
    attributes[2]: Attribute[50,71] name="viewBox" value="0 0 100 100" name[50,57] value[59,70]
    childNodes[0]: Text[72,74] value="\n\t"
    childNodes[1]: Element[74,89] name="style" name[75,80] content[81,81] startTag[74,81] endTag[81,89]
    childNodes[2]: Text[89,94] value="\n    "
    childNodes[3]: Element[94,218] name="style" name[95,100] content[101,210] startTag[94,101] endTag[210,218]
      childNodes: Text[101,210] value="\n        .st0{ fill:red; padding-top: 1em; padding-right: 1em; padding-bottom: 1em; padding-left: 1em; }\n    "
    childNodes[4]: Text[218,223] value="\n    "
    childNodes[5]: Element[223,356] name="rect" selfClosing name[224,228] content[356,356] startTag[223,356]
      attributes[0]: Attribute[229,240] name="width" value="100" name[229,234] value[236,239]
      attributes[1]: Attribute[241,253] name="height" value="100" name[241,247] value[249,252]
      attributes[2]: Attribute[254,265] name="class" value="st0" name[254,259] value[261,264]
      attributes[3]: Attribute[266,354] name="style" value="stroke-width:3;margin-top:1em;margin-right:1em;margin-bottom:1em;margin-left:1em" name[266,271] value[273,353]
    childNodes[6]: Text[356,357] value="\n"
```

## prints {"mode":"beautify"}: code

```
<svg id="test" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
	<style></style>
    <style>
        .st0{ fill:red; padding-top: 1em; padding-right: 1em; padding-bottom: 1em; padding-left: 1em; }
    </style>
    <rect
  width="100" height="100" class="st0"
  style="stroke-width:3;margin-top:1em;margin-right:1em;margin-bottom:1em;margin-left:1em"
/>
</svg>
```

## prints {"mode":"minify"}: code

```
<svg id="test" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
	<style/>
    <style>
        .st0{ fill:red; padding-top: 1em; padding-right: 1em; padding-bottom: 1em; padding-left: 1em; }
    </style>
    <rect width="100" height="100" class="st0" style="stroke-width:3;margin-top:1em;margin-right:1em;margin-bottom:1em;margin-left:1em"/>
</svg>
```

## prints {"mode":"minify","collapseWhitespace":true,"sortAttributes":true,"renderEmbeddedSource":"builtin"}: code

```
<svg id="test" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg"><style/><style>.st0{fill:red;padding:1em}</style><rect class="st0" height="100" style="stroke-width:3;margin:1em" width="100"/></svg>
```

## prints {"mode":"copy"}: code

```
<svg id="test" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
	<style></style>
    <style>
        .st0{ fill:red; padding-top: 1em; padding-right: 1em; padding-bottom: 1em; padding-left: 1em; }
    </style>
    <rect width="100" height="100" class="st0" style="stroke-width:3;margin-top:1em;margin-right:1em;margin-bottom:1em;margin-left:1em"/>
</svg>

```
