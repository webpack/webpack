## tokenizes: tokens

```
comment[0,54|2,52|0,2]<? text[54,55] attr[60,65|67,93|66,67|93,94]" attr[95,109|111,154|110,111|154,155]" attr[156,165|167,210|166,167|210,211]" attr[213,229|231,235|230,231|235,236]" attr[237,244|246,249|245,246|249,250]" open[55,251|56,59] text[251,252] attr[274,287|289,306|288,289|306,307]" attr[308,321|323,335|322,323|335,336]" attr[337,350|352,377|351,352|377,378]" attr[379,402|404,429|403,404|429,430]" attr[431,433|435,450|434,435|450,451]" open[252,453|253,273|451,452]/ text[453,454] attr[460,465|467,470|466,467|470,471]" attr[472,478|480,483|479,480|483,484]" attr[485,489|491,496|490,491|496,497]" attr[498,514|516,522|515,516|522,523]" attr[524,531|533,534|532,533|534,535]" open[454,537|455,459|535,536]/ text[537,538] close[538,544|540,543] text[544,545] end=545
```

## parses: tree

```
Document[0,545]
  childNodes[0]: ProcessingInstruction[0,54] name="xml" value="version=\"1.0\" encoding=\"UTF-8\" standalone=\"no\""
  childNodes[1]: Element[55,544] name="svg" name[56,59] content[251,538] startTag[55,251] endTag[538,544]
    attributes[0]: Attribute[60,94] name="xmlns" value="http://www.w3.org/2000/svg" name[60,65] value[67,93]
    attributes[1]: Attribute[95,155] name="xmlns:inkscape" value="http://www.inkscape.org/namespaces/inkscape" name[95,109] value[111,154]
    attributes[2]: Attribute[156,211] name="xmlns:foo" value="http://www.inkscape.org/namespaces/inkscape" name[156,165] value[167,210]
    attributes[3]: Attribute[213,236] name="inkscape:version" value="0.46" name[213,229] value[231,235]
    attributes[4]: Attribute[237,250] name="version" value="1.0" name[237,244] value[246,249]
    childNodes[0]: Text[251,252] value="\n"
    childNodes[1]: Element[252,453] name="inkscape:perspective" selfClosing name[253,273] content[453,453] startTag[252,453]
      attributes[0]: Attribute[274,307] name="inkscape:vp_x" value="0 : 526.18109 : 1" name[274,287] value[289,306]
      attributes[1]: Attribute[308,336] name="inkscape:vp_y" value="0 : 1000 : 0" name[308,321] value[323,335]
      attributes[2]: Attribute[337,378] name="inkscape:vp_z" value="744.09448 : 526.18109 : 1" name[337,350] value[352,377]
      attributes[3]: Attribute[379,430] name="inkscape:persp3d-origin" value="372.04724 : 350.78739 : 1" name[379,402] value[404,429]
      attributes[4]: Attribute[431,451] name="id" value="perspective3104" name[431,433] value[435,450]
    childNodes[2]: Text[453,454] value="\n"
    childNodes[3]: Element[454,537] name="rect" selfClosing name[455,459] content[537,537] startTag[454,537]
      attributes[0]: Attribute[460,471] name="width" value="300" name[460,465] value[467,470]
      attributes[1]: Attribute[472,484] name="height" value="200" name[472,478] value[480,483]
      attributes[2]: Attribute[485,497] name="fill" value="green" name[485,489] value[491,496]
      attributes[3]: Attribute[498,523] name="inkscape:collect" value="always" name[498,514] value[516,522]
      attributes[4]: Attribute[524,535] name="foo:bar" value="1" name[524,531] value[533,534]
    childNodes[4]: Text[537,538] value="\n"
```

## prints {"mode":"beautify"}: code

```
<?xml version="1.0" encoding="UTF-8" standalone="no"?><svg
  xmlns="http://www.w3.org/2000/svg"
  xmlns:inkscape="http://www.inkscape.org/namespaces/inkscape"
  xmlns:foo="http://www.inkscape.org/namespaces/inkscape"
  inkscape:version="0.46" version="1.0"
>
<inkscape:perspective
  inkscape:vp_x="0 : 526.18109 : 1" inkscape:vp_y="0 : 1000 : 0"
  inkscape:vp_z="744.09448 : 526.18109 : 1"
  inkscape:persp3d-origin="372.04724 : 350.78739 : 1" id="perspective3104"
/>
<rect
  width="300" height="200" fill="green" inkscape:collect="always" foo:bar="1"
/>
</svg>
```

## prints {"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" xmlns:inkscape="http://www.inkscape.org/namespaces/inkscape" xmlns:foo="http://www.inkscape.org/namespaces/inkscape" inkscape:version="0.46" version="1.0">
<inkscape:perspective inkscape:vp_x="0 : 526.18109 : 1" inkscape:vp_y="0 : 1000 : 0" inkscape:vp_z="744.09448 : 526.18109 : 1" inkscape:persp3d-origin="372.04724 : 350.78739 : 1" id="perspective3104"/>
<rect width="300" height="200" fill="green" inkscape:collect="always" foo:bar="1"/>
</svg>
```

## prints {"mode":"minify","sortAttributes":true,"removeSvgMetadata":true,"removeSvgEditorData":true,"removeUnusedSvgNamespaces":true,"removeEmptyAttributes":true,"collapseWhitespace":true,"shortenSvgNumbers":true,"shortenSvgColors":true,"shortenSvgPathData":true,"removeEmptyElements":true,"sortSvgSymbols":true,"convertSvgShapes":true,"cleanupSvgStructure":true,"mergeSvgPaths":true,"reuseSvgPaths":true,"sortSvgDefinitions":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg" xmlns:inkscape="http://www.inkscape.org/namespaces/inkscape"><inkscape:perspective id="perspective3104"/><path d="M0 0h300v200H0" fill="green"/></svg>
```

## prints {"mode":"minify","renderEmbeddedSource":"builtin"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" xmlns:inkscape="http://www.inkscape.org/namespaces/inkscape" xmlns:foo="http://www.inkscape.org/namespaces/inkscape" inkscape:version="0.46" version="1.0">
<inkscape:perspective inkscape:vp_x="0 : 526.18109 : 1" inkscape:vp_y="0 : 1000 : 0" inkscape:vp_z="744.09448 : 526.18109 : 1" inkscape:persp3d-origin="372.04724 : 350.78739 : 1" id="perspective3104"/>
<rect width="300" height="200" fill="green" inkscape:collect="always" foo:bar="1"/>
</svg>
```

## prints {"mode":"copy"}: code

```
<?xml version="1.0" encoding="UTF-8" standalone="no"?>
<svg xmlns="http://www.w3.org/2000/svg" xmlns:inkscape="http://www.inkscape.org/namespaces/inkscape"
xmlns:foo="http://www.inkscape.org/namespaces/inkscape"
	inkscape:version="0.46" version="1.0">
<inkscape:perspective inkscape:vp_x="0 : 526.18109 : 1" inkscape:vp_y="0 : 1000 : 0" inkscape:vp_z="744.09448 : 526.18109 : 1" inkscape:persp3d-origin="372.04724 : 350.78739 : 1" id="perspective3104"/>
<rect width="300" height="200" fill="green" inkscape:collect="always" foo:bar="1"/>
</svg>

```
