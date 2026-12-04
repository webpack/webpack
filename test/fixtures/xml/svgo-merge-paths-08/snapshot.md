## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" attr[40,47|49,60|48,49|60,61]" open[0,62|1,4] text[62,67] open[67,74|68,73] text[74,117] close[117,125|119,124] text[125,130] attr[146,148|150,158|149,150|158,159]" open[130,160|131,145] text[160,169] attr[175,181|183,184|182,183|184,185]" attr[186,196|198,205|197,198|205,206]" open[169,208|170,174|206,207]/ text[208,217] attr[223,229|231,232|230,231|232,233]" attr[234,244|246,253|245,246|253,254]" open[217,256|218,222|254,255]/ text[256,261] close[261,278|263,277] text[278,283] attr[289,293|295,309|294,295|309,310]" attr[311,312|314,336|313,314|336,337]" open[283,339|284,288|337,338]/ text[339,344] attr[350,354|356,370|355,356|370,371]" attr[372,373|375,401|374,375|401,402]" open[344,404|345,349|402,403]/ text[404,409] attr[415,420|422,441|421,422|441,442]" attr[443,444|446,470|445,446|470,471]" open[409,473|410,414|471,472]/ text[473,478] attr[484,489|491,510|490,491|510,511]" attr[512,513|515,543|514,515|543,544]" open[478,546|479,483|544,545]/ text[546,551] attr[557,562|564,566|563,564|566,567]" attr[568,569|571,595|570,571|595,596]" open[551,598|552,556|596,597]/ text[598,603] attr[609,614|616,618|615,616|618,619]" attr[620,621|623,651|622,623|651,652]" open[603,654|604,608|652,653]/ text[654,655] close[655,661|657,660] text[661,662] end=662
```

## parses: tree

```
Document[0,662]
  childNodes: Element[0,661] name="svg" name[1,4] content[62,655] startTag[0,62] endTag[655,661]
    attributes[0]: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    attributes[1]: Attribute[40,61] name="viewBox" value="0 0 300 300" name[40,47] value[49,60]
    childNodes[0]: Text[62,67] value="\n    "
    childNodes[1]: Element[67,125] name="style" name[68,73] content[74,117] startTag[67,74] endTag[117,125]
      childNodes: Text[74,117] value="\n        path.lg{fill:url(#gradient);}\n    "
    childNodes[2]: Text[125,130] value="\n    "
    childNodes[3]: Element[130,278] name="linearGradient" name[131,145] content[160,261] startTag[130,160] endTag[261,278]
      attributes: Attribute[146,159] name="id" value="gradient" name[146,148] value[150,158]
      childNodes[0]: Text[160,169] value="\n        "
      childNodes[1]: Element[169,208] name="stop" selfClosing name[170,174] content[208,208] startTag[169,208]
        attributes[0]: Attribute[175,185] name="offset" value="0" name[175,181] value[183,184]
        attributes[1]: Attribute[186,206] name="stop-color" value="#ff0000" name[186,196] value[198,205]
      childNodes[2]: Text[208,217] value="\n        "
      childNodes[3]: Element[217,256] name="stop" selfClosing name[218,222] content[256,256] startTag[217,256]
        attributes[0]: Attribute[223,233] name="offset" value="1" name[223,229] value[231,232]
        attributes[1]: Attribute[234,254] name="stop-color" value="#0000ff" name[234,244] value[246,253]
      childNodes[4]: Text[256,261] value="\n    "
    childNodes[4]: Text[278,283] value="\n    "
    childNodes[5]: Element[283,339] name="path" selfClosing name[284,288] content[339,339] startTag[283,339]
      attributes[0]: Attribute[289,310] name="fill" value="url(#gradient)" name[289,293] value[295,309]
      attributes[1]: Attribute[311,337] name="d" value="M 0 0 H 100 V 80 H 0 z" name[311,312] value[314,336]
    childNodes[6]: Text[339,344] value="\n    "
    childNodes[7]: Element[344,404] name="path" selfClosing name[345,349] content[404,404] startTag[344,404]
      attributes[0]: Attribute[350,371] name="fill" value="url(#gradient)" name[350,354] value[356,370]
      attributes[1]: Attribute[372,402] name="d" value="M 200 0 H 300 V 80 H 200 z" name[372,373] value[375,401]
    childNodes[8]: Text[404,409] value="\n    "
    childNodes[9]: Element[409,473] name="path" selfClosing name[410,414] content[473,473] startTag[409,473]
      attributes[0]: Attribute[415,442] name="style" value="fill:url(#gradient)" name[415,420] value[422,441]
      attributes[1]: Attribute[443,471] name="d" value="M 0 100 h 100 v 80 H 0 z" name[443,444] value[446,470]
    childNodes[10]: Text[473,478] value="\n    "
    childNodes[11]: Element[478,546] name="path" selfClosing name[479,483] content[546,546] startTag[478,546]
      attributes[0]: Attribute[484,511] name="style" value="fill:url(#gradient)" name[484,489] value[491,510]
      attributes[1]: Attribute[512,544] name="d" value="M 200 100 H 300 v 80 H 200 z" name[512,513] value[515,543]
    childNodes[12]: Text[546,551] value="\n    "
    childNodes[13]: Element[551,598] name="path" selfClosing name[552,556] content[598,598] startTag[551,598]
      attributes[0]: Attribute[557,567] name="class" value="lg" name[557,562] value[564,566]
      attributes[1]: Attribute[568,596] name="d" value="M 0 200 h 100 v 80 H 0 z" name[568,569] value[571,595]
    childNodes[14]: Text[598,603] value="\n    "
    childNodes[15]: Element[603,654] name="path" selfClosing name[604,608] content[654,654] startTag[603,654]
      attributes[0]: Attribute[609,619] name="class" value="lg" name[609,614] value[616,618]
      attributes[1]: Attribute[620,652] name="d" value="M 200 200 H 300 v 80 H 200 z" name[620,621] value[623,651]
    childNodes[16]: Text[654,655] value="\n"
```

## prints {"xml":true,"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 300">
    <style>
        path.lg{fill:url(#gradient);}
    </style>
    <linearGradient id="gradient">
        <stop offset="0" stop-color="#ff0000"/>
        <stop offset="1" stop-color="#0000ff"/>
    </linearGradient>
    <path fill="url(#gradient)" d="M 0 0 H 100 V 80 H 0 z"/>
    <path fill="url(#gradient)" d="M 200 0 H 300 V 80 H 200 z"/>
    <path style="fill:url(#gradient)" d="M 0 100 h 100 v 80 H 0 z"/>
    <path style="fill:url(#gradient)" d="M 200 100 H 300 v 80 H 200 z"/>
    <path class="lg" d="M 0 200 h 100 v 80 H 0 z"/>
    <path class="lg" d="M 200 200 H 300 v 80 H 200 z"/>
</svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: code

```
<svg viewBox="0 0 300 300" xmlns="http://www.w3.org/2000/svg"><style>path.lg{fill:url(#gradient)}</style><linearGradient id="gradient"><stop offset="0" stop-color="red"/><stop offset="1" stop-color="#00f"/></linearGradient><path d="M0 0h100v80H0z" fill="url(#gradient)"/><path d="M200 0h100v80h-100z" fill="url(#gradient)"/><path d="M0 100h100v80H0z" style="fill:url(#gradient)"/><path d="M200 100h100v80h-100z" style="fill:url(#gradient)"/><path d="M0 200h100v80H0z" class="lg"/><path d="M200 200h100v80h-100z" class="lg"/></svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: minimizer

```
{}
```
