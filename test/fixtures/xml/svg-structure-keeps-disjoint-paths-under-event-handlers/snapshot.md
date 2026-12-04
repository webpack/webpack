## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" open[0,40|1,4] attr[46,47|49,55|48,49|55,56]" open[40,58|41,45|56,57]/ attr[64,65|67,75|66,67|75,76]" attr[77,84|86,89|85,86|89,90]" open[58,92|59,63|90,91]/ close[92,98|94,97] text[98,99] end=99
```

## parses: tree

```
Document[0,99]
  childNodes: Element[0,98] name="svg" name[1,4] content[40,92] startTag[0,40] endTag[92,98]
    attributes: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    childNodes[0]: Element[40,58] name="path" selfClosing name[41,45] content[58,58] startTag[40,58]
      attributes: Attribute[46,56] name="d" value="M0 0h5" name[46,47] value[49,55]
    childNodes[1]: Element[58,92] name="path" selfClosing name[59,63] content[92,92] startTag[58,92]
      attributes[0]: Attribute[64,76] name="d" value="M100 0h5" name[64,65] value[67,75]
      attributes[1]: Attribute[77,90] name="onclick" value="f()" name[77,84] value[86,89]
```

## prints {"xml":true,"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><path d="M0 0h5"/><path d="M100 0h5" onclick="f()"/></svg>
```

## prints {"xml":true,"mode":"minify","collapseWhitespace":true,"mergeDisjointSvgPaths":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><path d="M0 0h5"/><path d="M100 0h5" onclick="f()"/></svg>
```

## prints {"xml":true,"mode":"minify","collapseWhitespace":true,"mergeDisjointSvgPaths":true,"shortenSvgPathData":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><path d="M0 0h5"/><path d="M100 0h5" onclick="f()"/></svg>
```
