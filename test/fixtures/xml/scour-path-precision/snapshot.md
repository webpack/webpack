## tokenizes: tokens

```
comment[0,38|2,36|0,2]<? text[38,39] attr[44,49|51,77|50,51|77,78]" open[39,79|40,43] text[79,82] attr[88,90|92,94|91,92|94,95]" attr[96,97|99,160|98,99|160,161]" open[82,164|83,87|162,163]/ text[164,170] attr[176,178|180,182|179,180|182,183]" attr[184,185|187,233|186,187|233,234]" open[170,237|171,175|235,236]/ text[237,240] attr[246,248|250,252|249,250|252,253]" attr[254,255|257,303|256,257|303,304]" open[240,307|241,245|305,306]/ text[307,310] attr[316,318|320,322|319,320|322,323]" attr[324,325|327,373|326,327|373,374]" open[310,377|311,315|375,376]/ text[377,380] attr[386,388|390,392|389,390|392,393]" attr[394,395|397,443|396,397|443,444]" open[380,447|381,385|445,446]/ text[447,453] attr[459,461|463,465|462,463|465,466]" attr[467,468|470,505|469,470|505,506]" open[453,509|454,458|507,508]/ text[509,510] close[510,516|512,515] text[516,517] end=517
```

## parses: tree

```
Document[0,517]
  childNodes[0]: ProcessingInstruction[0,38] name="xml" value="version=\"1.0\" encoding=\"UTF-8\""
  childNodes[1]: Element[39,516] name="svg" name[40,43] content[79,510] startTag[39,79] endTag[510,516]
    attributes: Attribute[44,78] name="xmlns" value="http://www.w3.org/2000/svg" name[44,49] value[51,77]
    childNodes[0]: Text[79,82] value="\n  "
    childNodes[1]: Element[82,164] name="path" selfClosing name[83,87] content[164,164] startTag[82,164]
      attributes[0]: Attribute[88,95] name="id" value="p0" name[88,90] value[92,94]
      attributes[1]: Attribute[96,161] name="d" value="M 100.0000001 99.9999999 h100.01 v123456789.123456789 h-100 z" name[96,97] value[99,160]
    childNodes[2]: Text[164,170] value="\n  \n  "
    childNodes[3]: Element[170,237] name="path" selfClosing name[171,175] content[237,237] startTag[170,237]
      attributes[0]: Attribute[176,183] name="id" value="p1" name[176,178] value[180,182]
      attributes[1]: Attribute[184,234] name="d" value="m  1    21    321    4321    54321    654321  " name[184,185] value[187,233]
    childNodes[4]: Text[237,240] value="\n  "
    childNodes[5]: Element[240,307] name="path" selfClosing name[241,245] content[307,307] startTag[240,307]
      attributes[0]: Attribute[246,253] name="id" value="p2" name[246,248] value[250,252]
      attributes[1]: Attribute[254,304] name="d" value="m  1.0  21.0  321.0  4321.0  54321.0  654321.0" name[254,255] value[257,303]
    childNodes[6]: Text[307,310] value="\n  "
    childNodes[7]: Element[310,377] name="path" selfClosing name[311,315] content[377,377] startTag[310,377]
      attributes[0]: Attribute[316,323] name="id" value="p3" name[316,318] value[320,322]
      attributes[1]: Attribute[324,374] name="d" value="m 01   021   0321   04321   054321   0654321  " name[324,325] value[327,373]
    childNodes[8]: Text[377,380] value="\n  "
    childNodes[9]: Element[380,447] name="path" selfClosing name[381,385] content[447,447] startTag[380,447]
      attributes[0]: Attribute[386,393] name="id" value="p4" name[386,388] value[390,392]
      attributes[1]: Attribute[394,444] name="d" value="m -1   -21   -321   -4321   -54321   -654321  " name[394,395] value[397,443]
    childNodes[10]: Text[447,453] value="\n  \n  "
    childNodes[11]: Element[453,509] name="path" selfClosing name[454,458] content[509,509] startTag[453,509]
      attributes[0]: Attribute[459,466] name="id" value="p6" name[459,461] value[463,465]
      attributes[1]: Attribute[467,506] name="d" value="m 123.456 101.001 -123.456 -101.001" name[467,468] value[470,505]
    childNodes[12]: Text[509,510] value="\n"
```

## prints {"mode":"beautify"}: code

```
<?xml version="1.0" encoding="UTF-8"?><svg xmlns="http://www.w3.org/2000/svg">
  <path
  id="p0" d="M 100.0000001 99.9999999 h100.01 v123456789.123456789 h-100 z"
/>
  
  <path id="p1" d="m  1    21    321    4321    54321    654321  "/>
  <path id="p2" d="m  1.0  21.0  321.0  4321.0  54321.0  654321.0"/>
  <path id="p3" d="m 01   021   0321   04321   054321   0654321  "/>
  <path id="p4" d="m -1   -21   -321   -4321   -54321   -654321  "/>
  
  <path id="p6" d="m 123.456 101.001 -123.456 -101.001"/>
</svg>
```

## prints {"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
  <path id="p0" d="M 100.0000001 99.9999999 h100.01 v123456789.123456789 h-100 z"/>
  
  <path id="p1" d="m  1    21    321    4321    54321    654321  "/>
  <path id="p2" d="m  1.0  21.0  321.0  4321.0  54321.0  654321.0"/>
  <path id="p3" d="m 01   021   0321   04321   054321   0654321  "/>
  <path id="p4" d="m -1   -21   -321   -4321   -54321   -654321  "/>
  
  <path id="p6" d="m 123.456 101.001 -123.456 -101.001"/>
</svg>
```

## prints {"mode":"minify","sortAttributes":true,"removeSvgMetadata":true,"removeSvgEditorData":true,"removeUnusedSvgNamespaces":true,"removeEmptyAttributes":true,"collapseWhitespace":true,"shortenSvgNumbers":true,"shortenSvgColors":true,"shortenSvgPathData":true,"removeEmptyElements":true,"sortSvgSymbols":true,"convertSvgShapes":true,"cleanupSvgStructure":true,"mergeSvgPaths":true,"reuseSvgPaths":true,"sortSvgDefinitions":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><path d="M100.0000001 99.9999999h100.01v123456789.123456789h-100z" id="p0"/><path d="m1 21 321 4321 54321 654321" id="p1"/><path d="m1 21 321 4321 54321 654321" id="p2"/><path d="m1 21 321 4321 54321 654321" id="p3"/><path d="m-1-21-321-4321-54321-654321" id="p4"/><path d="m123.456 101.001L0 0" id="p6"/></svg>
```

## prints {"mode":"minify","renderEmbeddedSource":"builtin"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
  <path id="p0" d="M 100.0000001 99.9999999 h100.01 v123456789.123456789 h-100 z"/>
  
  <path id="p1" d="m  1    21    321    4321    54321    654321  "/>
  <path id="p2" d="m  1.0  21.0  321.0  4321.0  54321.0  654321.0"/>
  <path id="p3" d="m 01   021   0321   04321   054321   0654321  "/>
  <path id="p4" d="m -1   -21   -321   -4321   -54321   -654321  "/>
  
  <path id="p6" d="m 123.456 101.001 -123.456 -101.001"/>
</svg>
```

## prints {"mode":"copy"}: code

```
<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg">
  <path id="p0" d="M 100.0000001 99.9999999 h100.01 v123456789.123456789 h-100 z" />
  
  <path id="p1" d="m  1    21    321    4321    54321    654321  " />
  <path id="p2" d="m  1.0  21.0  321.0  4321.0  54321.0  654321.0" />
  <path id="p3" d="m 01   021   0321   04321   054321   0654321  " />
  <path id="p4" d="m -1   -21   -321   -4321   -54321   -654321  " />
  
  <path id="p6" d="m 123.456 101.001 -123.456 -101.001" />
</svg>

```
