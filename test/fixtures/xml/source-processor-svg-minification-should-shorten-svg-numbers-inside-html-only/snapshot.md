## tokenizes: tokens

```
open[0,5|1,4] attr[11,12|14,21|13,14|21,22]" attr[23,35|37,40|36,37|40,41]" open[5,43|6,10|41,42]/ attr[49,50|52,63|51,52|63,64]" attr[65,77|79,86|78,79|86,87]" open[43,89|44,48|87,88]/ close[89,95|91,94] end=95
```

## parses: tree

```
Document[0,95]
  childNodes: Element[0,95] name="svg" name[1,4] content[5,89] startTag[0,5] endTag[89,95]
    childNodes[0]: Element[5,43] name="path" selfClosing name[6,10] content[43,43] startTag[5,43]
      attributes[0]: Attribute[11,22] name="d" value="M0.50 0" name[11,12] value[14,21]
      attributes[1]: Attribute[23,41] name="stroke-width" value="2.0" name[23,35] value[37,40]
    childNodes[1]: Element[43,89] name="path" selfClosing name[44,48] content[89,89] startTag[43,89]
      attributes[0]: Attribute[49,64] name="d" value="M0.50 0" name[49,50] value[52,63]
      attributes[1]: Attribute[65,87] name="stroke-width" value="2.0" name[65,77] value[79,86]
```

## prints {"mode":"beautify"}: code

```
<svg><path d="M0.50 0" stroke-width="2.0"/><path d="M0&#46;50 0" stroke-width="2&#46;0"/></svg>
```

## prints {"mode":"minify"}: code

```
<svg><path d="M0.50 0" stroke-width="2.0"/><path d="M0.50 0" stroke-width="2.0"/></svg>
```

## prints {"mode":"minify","shortenSvgNumbers":true,"xml":false}: code

```
<svg><path d="M0.50 0" stroke-width=2 /><path d="M0.50 0" stroke-width=2 /></svg>
```

## prints {"mode":"minify","shortenSvgPathData":true,"xml":false}: code

```
<svg><path d="M.5 0" stroke-width=2.0 /><path d="M.5 0" stroke-width=2.0 /></svg>
```
