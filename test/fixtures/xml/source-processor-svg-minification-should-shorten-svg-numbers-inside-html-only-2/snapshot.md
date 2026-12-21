## tokenizes: tokens

```
open[0,5|1,4] attr[11,12|14,20|13,14|20,21]" attr[22,34|36,37|35,36|37,38]" open[5,40|6,10|38,39]/ attr[46,47|49,59|48,49|59,60]" attr[61,73|75,81|74,75|81,82]" open[40,84|41,45|82,83]/ close[84,90|86,89] end=90
```

## parses: tree

```
Document[0,90]
  childNodes: Element[0,90] name="svg" name[1,4] content[5,84] startTag[0,5] endTag[84,90]
    childNodes[0]: Element[5,40] name="path" selfClosing name[6,10] content[40,40] startTag[5,40]
      attributes[0]: Attribute[11,21] name="d" value="M0 0 X" name[11,12] value[14,20]
      attributes[1]: Attribute[22,38] name="stroke-width" value="x" name[22,34] value[36,37]
    childNodes[1]: Element[40,84] name="path" selfClosing name[41,45] content[84,84] startTag[40,84]
      attributes[0]: Attribute[46,60] name="d" value="M0 0 X" name[46,47] value[49,59]
      attributes[1]: Attribute[61,82] name="stroke-width" value="x." name[61,73] value[75,81]
```

## prints {"mode":"beautify"}: code

```
<svg><path d="M0 0 X" stroke-width="x"/><path d="M0 0 &#88;" stroke-width="x&#46;"/></svg>
```

## prints {"mode":"minify"}: code

```
<svg><path d="M0 0 X" stroke-width="x"/><path d="M0 0 X" stroke-width="x."/></svg>
```

## prints {"mode":"minify","shortenSvgNumbers":true,"shortenSvgPathData":true,"xml":false}: code

```
<svg><path d="M0 0 X" stroke-width=x /><path d="M0 0 X" stroke-width=x. /></svg>
```
