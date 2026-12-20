## tokenizes: tokens

```
comment[0,54|2,52|0,2]<? text[54,55] attr[60,65|67,93|66,67|93,94]" attr[95,106|108,136|107,108|136,137]" attr[138,152|154,204|153,154|204,205]" attr[206,215|217,267|216,217|267,268]" attr[269,285|287,291|286,287|291,292]" open[55,293|56,59] text[293,296] attr[316,318|320,324|319,320|324,325]" attr[326,335|337,344|336,337|344,345]" attr[346,357|359,366|358,359|366,367]" attr[368,381|383,386|382,383|386,387]" attr[388,401|403,408|402,403|408,409]" attr[410,424|426,428|425,426|428,429]" attr[430,445|447,449|446,447|449,450]" open[296,452|297,315|450,451]/ text[452,455] attr[461,466|468,471|467,468|471,472]" attr[473,479|481,484|480,481|484,485]" attr[486,490|492,497|491,492|497,498]" attr[499,511|513,514|512,513|514,515]" attr[516,523|525,526|524,525|526,527]" open[455,529|456,460|527,528]/ text[529,530] close[530,536|532,535] text[536,540] end=540
```

## parses: tree

```
Document[0,540]
  childNodes[0]: ProcessingInstruction[0,54] name="xml" value="version=\"1.0\" encoding=\"UTF-8\" standalone=\"no\""
  childNodes[1]: Element[55,536] name="svg" name[56,59] content[293,530] startTag[55,293] endTag[530,536]
    attributes[0]: Attribute[60,94] name="xmlns" value="http://www.w3.org/2000/svg" name[60,65] value[67,93]
    attributes[1]: Attribute[95,137] name="xmlns:xlink" value="http://www.w3.org/1999/xlink" name[95,106] value[108,136]
    attributes[2]: Attribute[138,205] name="xmlns:sodipodi" value="http://sodipodi.sourceforge.net/DTD/sodipodi-0.dtd" name[138,152] value[154,204]
    attributes[3]: Attribute[206,268] name="xmlns:foo" value="http://sodipodi.sourceforge.net/DTD/sodipodi-0.dtd" name[206,215] value[217,267]
    attributes[4]: Attribute[269,292] name="sodipodi:version" value="0.32" name[269,285] value[287,291]
    childNodes[0]: Text[293,296] value="\n  "
    childNodes[1]: Element[296,452] name="sodipodi:namedview" selfClosing name[297,315] content[452,452] startTag[296,452]
      attributes[0]: Attribute[316,325] name="id" value="base" name[316,318] value[320,324]
      attributes[1]: Attribute[326,345] name="pagecolor" value="#ffffff" name[326,335] value[337,344]
      attributes[2]: Attribute[346,367] name="bordercolor" value="#666666" name[346,357] value[359,366]
      attributes[3]: Attribute[368,387] name="borderopacity" value="1.0" name[368,381] value[383,386]
      attributes[4]: Attribute[388,409] name="gridtolerance" value="10000" name[388,401] value[403,408]
      attributes[5]: Attribute[410,429] name="guidetolerance" value="10" name[410,424] value[426,428]
      attributes[6]: Attribute[430,450] name="objecttolerance" value="10" name[430,445] value[447,449]
    childNodes[2]: Text[452,455] value="\n  "
    childNodes[3]: Element[455,529] name="rect" selfClosing name[456,460] content[529,529] startTag[455,529]
      attributes[0]: Attribute[461,472] name="width" value="300" name[461,466] value[468,471]
      attributes[1]: Attribute[473,485] name="height" value="200" name[473,479] value[481,484]
      attributes[2]: Attribute[486,498] name="fill" value="green" name[486,490] value[492,497]
      attributes[3]: Attribute[499,515] name="sodipodi:bar" value="1" name[499,511] value[513,514]
      attributes[4]: Attribute[516,527] name="foo:baz" value="1" name[516,523] value[525,526]
    childNodes[4]: Text[529,530] value="\n"
```

## prints {"mode":"beautify"}: code

```
<?xml version="1.0" encoding="UTF-8" standalone="no"?><svg
  xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink"
  xmlns:sodipodi="http://sodipodi.sourceforge.net/DTD/sodipodi-0.dtd"
  xmlns:foo="http://sodipodi.sourceforge.net/DTD/sodipodi-0.dtd"
  sodipodi:version="0.32"
>
  <sodipodi:namedview
  id="base" pagecolor="#ffffff" bordercolor="#666666" borderopacity="1.0"
  gridtolerance="10000" guidetolerance="10" objecttolerance="10"
/>
  <rect width="300" height="200" fill="green" sodipodi:bar="1" foo:baz="1"/>
</svg>
```

## prints {"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" xmlns:sodipodi="http://sodipodi.sourceforge.net/DTD/sodipodi-0.dtd" xmlns:foo="http://sodipodi.sourceforge.net/DTD/sodipodi-0.dtd" sodipodi:version="0.32">
  <sodipodi:namedview id="base" pagecolor="#ffffff" bordercolor="#666666" borderopacity="1.0" gridtolerance="10000" guidetolerance="10" objecttolerance="10"/>
  <rect width="300" height="200" fill="green" sodipodi:bar="1" foo:baz="1"/>
</svg>
```

## prints {"mode":"minify","sortAttributes":true,"removeSvgMetadata":true,"removeSvgEditorData":true,"removeUnusedSvgNamespaces":true,"removeEmptyAttributes":true,"collapseWhitespace":true,"shortenSvgNumbers":true,"shortenSvgColors":true,"shortenSvgPathData":true,"removeEmptyElements":true,"sortSvgSymbols":true,"convertSvgShapes":true,"cleanupSvgStructure":true,"mergeSvgPaths":true,"reuseSvgPaths":true,"sortSvgDefinitions":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg" xmlns:sodipodi="http://sodipodi.sourceforge.net/DTD/sodipodi-0.dtd"><sodipodi:namedview bordercolor="#666666" borderopacity="1.0" gridtolerance="10000" guidetolerance="10" id="base" objecttolerance="10" pagecolor="#ffffff"/><path d="M0 0h300v200H0" fill="green"/></svg>
```

## prints {"mode":"minify","renderEmbeddedSource":"builtin"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" xmlns:sodipodi="http://sodipodi.sourceforge.net/DTD/sodipodi-0.dtd" xmlns:foo="http://sodipodi.sourceforge.net/DTD/sodipodi-0.dtd" sodipodi:version="0.32">
  <sodipodi:namedview id="base" pagecolor="#ffffff" bordercolor="#666666" borderopacity="1.0" gridtolerance="10000" guidetolerance="10" objecttolerance="10"/>
  <rect width="300" height="200" fill="green" sodipodi:bar="1" foo:baz="1"/>
</svg>
```

## prints {"mode":"copy"}: code

```
<?xml version="1.0" encoding="UTF-8" standalone="no"?>
<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" xmlns:sodipodi="http://sodipodi.sourceforge.net/DTD/sodipodi-0.dtd"
xmlns:foo="http://sodipodi.sourceforge.net/DTD/sodipodi-0.dtd" sodipodi:version="0.32">
  <sodipodi:namedview id="base" pagecolor="#ffffff" bordercolor="#666666" borderopacity="1.0" gridtolerance="10000" guidetolerance="10" objecttolerance="10"/>
  <rect width="300" height="200" fill="green" sodipodi:bar="1" foo:baz="1"/>
</svg>
  

```
