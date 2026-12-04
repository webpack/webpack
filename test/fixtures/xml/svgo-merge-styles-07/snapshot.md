## tokenizes: tokens

```
attr[5,7|9,13|8,9|13,14]" attr[15,20|22,48|21,22|48,49]" attr[50,57|59,70|58,59|70,71]" open[0,72|1,4] text[72,74] open[74,81|75,80] close[81,89|83,88] text[89,94] open[94,101|95,100] text[101,106] close[106,114|108,113] text[114,119] attr[125,130|132,135|131,132|135,136]" attr[137,143|145,148|144,145|148,149]" attr[150,155|157,160|156,157|160,161]" attr[162,167|169,249|168,169|249,250]" open[119,252|120,124|250,251]/ text[252,253] close[253,259|255,258] text[259,260] end=260
```

## parses: tree

```
Document[0,260]
  childNodes: Element[0,259] name="svg" name[1,4] content[72,253] startTag[0,72] endTag[253,259]
    attributes[0]: Attribute[5,14] name="id" value="test" name[5,7] value[9,13]
    attributes[1]: Attribute[15,49] name="xmlns" value="http://www.w3.org/2000/svg" name[15,20] value[22,48]
    attributes[2]: Attribute[50,71] name="viewBox" value="0 0 100 100" name[50,57] value[59,70]
    childNodes[0]: Text[72,74] value="\n\t"
    childNodes[1]: Element[74,89] name="style" name[75,80] content[81,81] startTag[74,81] endTag[81,89]
    childNodes[2]: Text[89,94] value="\n    "
    childNodes[3]: Element[94,114] name="style" name[95,100] content[101,106] startTag[94,101] endTag[106,114]
      childNodes: Text[101,106] value="\n    "
    childNodes[4]: Text[114,119] value="\n    "
    childNodes[5]: Element[119,252] name="rect" selfClosing name[120,124] content[252,252] startTag[119,252]
      attributes[0]: Attribute[125,136] name="width" value="100" name[125,130] value[132,135]
      attributes[1]: Attribute[137,149] name="height" value="100" name[137,143] value[145,148]
      attributes[2]: Attribute[150,161] name="class" value="st0" name[150,155] value[157,160]
      attributes[3]: Attribute[162,250] name="style" value="stroke-width:3;margin-top:1em;margin-right:1em;margin-bottom:1em;margin-left:1em" name[162,167] value[169,249]
    childNodes[6]: Text[252,253] value="\n"
```

## prints {"xml":true,"mode":"minify"}: code

```
<svg id="test" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
	<style/>
    <style>
    </style>
    <rect width="100" height="100" class="st0" style="stroke-width:3;margin-top:1em;margin-right:1em;margin-bottom:1em;margin-left:1em"/>
</svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: code

```
<svg id="test" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg"><style/><style>
    </style><rect class="st0" height="100" style="stroke-width:3;margin:1em" width="100"/></svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: minimizer

```
{}
```
