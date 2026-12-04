## tokenizes: tokens

```
attr[5,10|12,15|11,12|15,16]" attr[17,23|25,28|24,25|28,29]" attr[30,35|37,63|36,37|63,64]" open[0,65|1,4] text[65,70] open[70,77|71,76] text[77,422] close[422,430|424,429] text[430,435] attr[441,446|448,452|447,448|452,453]" attr[454,455|457,459|456,457|459,460]" attr[461,462|464,466|463,464|466,467]" attr[468,473|475,478|474,475|478,479]" attr[480,486|488,491|487,488|491,492]" open[435,494|436,440|492,493]/ text[494,499] attr[505,510|512,522|511,512|522,523]" attr[524,525|527,529|526,527|529,530]" attr[531,532|534,536|533,534|536,537]" attr[538,543|545,548|544,545|548,549]" attr[550,556|558,561|557,558|561,562]" open[499,564|500,504|562,563]/ text[564,569] attr[575,580|582,593|581,582|593,594]" attr[595,596|598,600|597,598|600,601]" attr[602,603|605,607|604,605|607,608]" attr[609,614|616,619|615,616|619,620]" attr[621,627|629,632|628,629|632,633]" open[569,635|570,574|633,634]/ text[635,640] attr[646,651|653,653|652,653|653,654]" attr[655,657|659,663|658,659|663,664]" attr[665,666|668,670|667,668|670,671]" attr[672,673|675,677|674,675|677,678]" attr[679,684|686,689|685,686|689,690]" attr[691,697|699,702|698,699|702,703]" open[640,705|641,645|703,704]/ text[705,706] close[706,712|708,711] text[712,713] end=713
```

## parses: tree

```
Document[0,713]
  childNodes: Element[0,712] name="svg" name[1,4] content[65,706] startTag[0,65] endTag[706,712]
    attributes[0]: Attribute[5,16] name="width" value="120" name[5,10] value[12,15]
    attributes[1]: Attribute[17,29] name="height" value="120" name[17,23] value[25,28]
    attributes[2]: Attribute[30,64] name="xmlns" value="http://www.w3.org/2000/svg" name[30,35] value[37,63]
    childNodes[0]: Text[65,70] value="\n    "
    childNodes[1]: Element[70,430] name="style" name[71,76] content[77,422] startTag[70,77] endTag[422,430]
      childNodes: Text[77,422] value="\n        .test {\n            color: blue;\n        }\n        .test2 {\n            color: green;\n        }\n        #test {\n            color: red;\n        }\n        .test3 .test4 {\n            color: black;\n        }\n        .test5.test6 {\n            color: brown;\n        }\n        .test5.test6 #test7 {\n            color: yellow;\n        }\n    "
    childNodes[2]: Text[430,435] value="\n    "
    childNodes[3]: Element[435,494] name="rect" selfClosing name[436,440] content[494,494] startTag[435,494]
      attributes[0]: Attribute[441,453] name="class" value="test" name[441,446] value[448,452]
      attributes[1]: Attribute[454,460] name="x" value="10" name[454,455] value[457,459]
      attributes[2]: Attribute[461,467] name="y" value="10" name[461,462] value[464,466]
      attributes[3]: Attribute[468,479] name="width" value="100" name[468,473] value[475,478]
      attributes[4]: Attribute[480,492] name="height" value="100" name[480,486] value[488,491]
    childNodes[4]: Text[494,499] value="\n    "
    childNodes[5]: Element[499,564] name="rect" selfClosing name[500,504] content[564,564] startTag[499,564]
      attributes[0]: Attribute[505,523] name="class" value="test test2" name[505,510] value[512,522]
      attributes[1]: Attribute[524,530] name="x" value="10" name[524,525] value[527,529]
      attributes[2]: Attribute[531,537] name="y" value="10" name[531,532] value[534,536]
      attributes[3]: Attribute[538,549] name="width" value="100" name[538,543] value[545,548]
      attributes[4]: Attribute[550,562] name="height" value="100" name[550,556] value[558,561]
    childNodes[6]: Text[564,569] value="\n    "
    childNodes[7]: Element[569,635] name="rect" selfClosing name[570,574] content[635,635] startTag[569,635]
      attributes[0]: Attribute[575,594] name="class" value="test  test2" name[575,580] value[582,593]
      attributes[1]: Attribute[595,601] name="x" value="10" name[595,596] value[598,600]
      attributes[2]: Attribute[602,608] name="y" value="10" name[602,603] value[605,607]
      attributes[3]: Attribute[609,620] name="width" value="100" name[609,614] value[616,619]
      attributes[4]: Attribute[621,633] name="height" value="100" name[621,627] value[629,632]
    childNodes[8]: Text[635,640] value="\n    "
    childNodes[9]: Element[640,705] name="rect" selfClosing name[641,645] content[705,705] startTag[640,705]
      attributes[0]: Attribute[646,654] name="class" name[646,651] value[653,653]
      attributes[1]: Attribute[655,664] name="id" value="test" name[655,657] value[659,663]
      attributes[2]: Attribute[665,671] name="x" value="10" name[665,666] value[668,670]
      attributes[3]: Attribute[672,678] name="y" value="10" name[672,673] value[675,677]
      attributes[4]: Attribute[679,690] name="width" value="100" name[679,684] value[686,689]
      attributes[5]: Attribute[691,703] name="height" value="100" name[691,697] value[699,702]
    childNodes[10]: Text[705,706] value="\n"
```

## prints {"xml":true,"mode":"minify"}: code

```
<svg width="120" height="120" xmlns="http://www.w3.org/2000/svg">
    <style>
        .test {
            color: blue;
        }
        .test2 {
            color: green;
        }
        #test {
            color: red;
        }
        .test3 .test4 {
            color: black;
        }
        .test5.test6 {
            color: brown;
        }
        .test5.test6 #test7 {
            color: yellow;
        }
    </style>
    <rect class="test" x="10" y="10" width="100" height="100"/>
    <rect class="test test2" x="10" y="10" width="100" height="100"/>
    <rect class="test  test2" x="10" y="10" width="100" height="100"/>
    <rect class="" id="test" x="10" y="10" width="100" height="100"/>
</svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: code

```
<svg height="120" width="120" xmlns="http://www.w3.org/2000/svg"><style>.test{color:blue}.test2{color:green}#test{color:red}.test3 .test4{color:#000}.test5.test6{color:brown}.test5.test6 #test7{color:#ff0}</style><rect height="100" width="100" x="10" y="10" class="test"/><rect height="100" width="100" x="10" y="10" class="test test2"/><rect height="100" width="100" x="10" y="10" class="test  test2"/><rect height="100" width="100" x="10" y="10" id="test"/></svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: minimizer

```
{}
```
