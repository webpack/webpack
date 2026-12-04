## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" attr[40,49|51,79|50,51|79,80]" attr[81,88|90,101|89,90|101,102]" attr[103,110|112,115|111,112|115,116]" open[0,117|1,4] text[117,120] attr[123,127|129,167|128,129|167,168]" open[120,169|121,122] text[169,174] attr[180,181|183,185|182,183|185,186]" open[174,187|175,179] text[187,190] close[190,197|192,196] text[197,200] close[200,204|202,203] text[204,207] attr[210,218|220,258|219,220|258,259]" open[207,260|208,209] text[260,265] attr[271,272|274,276|273,274|276,277]" open[265,278|266,270] text[278,281] close[281,288|283,287] text[288,291] close[291,295|293,294] text[295,296] close[296,302|298,301] text[302,303] end=303
```

## parses: tree

```
Document[0,303]
  childNodes: Element[0,302] name="svg" name[1,4] content[117,296] startTag[0,117] endTag[296,302]
    attributes[0]: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    attributes[1]: Attribute[40,80] name="xmlns:uwu" value="http://www.w3.org/1999/xlink" name[40,49] value[51,79]
    attributes[2]: Attribute[81,102] name="viewBox" value="0 0 100 100" name[81,88] value[90,101]
    attributes[3]: Attribute[103,116] name="version" value="1.1" name[103,110] value[112,115]
    childNodes[0]: Text[117,120] value="\n  "
    childNodes[1]: Element[120,204] name="a" name[121,122] content[169,200] startTag[120,169] endTag[200,204]
      attributes: Attribute[123,168] name="href" value="javascript:(() => { alert('uwu') })();" name[123,127] value[129,167]
      childNodes[0]: Text[169,174] value="\n    "
      childNodes[1]: Element[174,197] name="text" name[175,179] content[187,190] startTag[174,187] endTag[190,197]
        attributes: Attribute[180,186] name="y" value="20" name[180,181] value[183,185]
        childNodes: Text[187,190] value="uwu"
      childNodes[2]: Text[197,200] value="\n  "
    childNodes[2]: Text[204,207] value="\n  "
    childNodes[3]: Element[207,295] name="a" name[208,209] content[260,291] startTag[207,260] endTag[291,295]
      attributes: Attribute[210,259] name="uwu:href" value="javascript:(() => { alert('uwu') })();" name[210,218] value[220,258]
      childNodes[0]: Text[260,265] value="\n    "
      childNodes[1]: Element[265,288] name="text" name[266,270] content[278,281] startTag[265,278] endTag[281,288]
        attributes: Attribute[271,277] name="y" value="30" name[271,272] value[274,276]
        childNodes: Text[278,281] value="uwu"
      childNodes[2]: Text[288,291] value="\n  "
    childNodes[4]: Text[295,296] value="\n"
```

## prints {"xml":true,"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" xmlns:uwu="http://www.w3.org/1999/xlink" viewBox="0 0 100 100" version="1.1">
  <a href="javascript:(() => { alert('uwu') })();">
    <text y="20">uwu</text>
  </a>
  <a uwu:href="javascript:(() => { alert('uwu') })();">
    <text y="30">uwu</text>
  </a>
</svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: code

```
<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" xmlns:uwu="http://www.w3.org/1999/xlink"><a href="javascript:(() => { alert('uwu') })();"><text y="20">uwu</text></a><a uwu:href="javascript:(() => { alert('uwu') })();"><text y="30">uwu</text></a></svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: minimizer

```
{}
```
