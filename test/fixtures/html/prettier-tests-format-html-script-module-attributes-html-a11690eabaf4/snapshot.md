## tokenizes: tokens

```
attr[8,11|13,21|12,13|21,22]" attr[23,27|29,35|28,29|35,36]" attr[37,45|47,58|46,47|58,59]" open[0,60|1,7] close[60,69|62,68] text[69,70] end=70
```

## parses: tree

```
Document[0,70]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes[0]: Element[0,69] name="script" name[1,7] content[60,60] startTag[0,60] endTag[60,69]
        attributes[0]: Attribute[8,22] name="src" value="foo.wasm" name[8,11] value[13,21]
        attributes[1]: Attribute[23,36] name="type" value="module" name[23,27] value[29,35]
        attributes[2]: Attribute[37,59] name="withtype" value="webassembly" name[37,45] value[47,58]
      childNodes[1]: Text[69,70] value="\n"
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[0,60]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<script src="foo.wasm" type="module" withtype="webassembly"></script>

```

## prints {"mode":"minify"}: code

```
<script src=foo.wasm type=module withtype=webassembly></script>
```
