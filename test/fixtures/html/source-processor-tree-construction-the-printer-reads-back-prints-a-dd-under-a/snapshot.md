## tokenizes: tokens

```
open[0,5|1,4] open[5,20|6,19] open[20,24|21,23] text[24,25] end=25
```

## parses: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,25] name="svg" svg name[1,4] content[5,25] startTag[0,5]
        childNodes: Element[5,25] name="foreignObject" svg name[6,19] content[20,25] startTag[5,20]
          childNodes: Element[20,25] name="dd" name[21,23] content[24,25] startTag[20,24]
            childNodes: Text[24,25] value="x"
```

## parses: errors

```
warning[0,5]:expected-doctype-but-got-start-tag warning[25,25]:expected-closing-tag-but-got-eof
```

## prints {"mode":"minify"}: code

```
<svg><foreignObject><dd>x</dd></foreignObject></svg>
```

## prints {"mode":"beautify"}: code

```
<svg><foreignObject><dd>x</dd></foreignObject></svg>
```

## parses {"options":{"scripting":true}}: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,25] name="svg" svg name[1,4] content[5,25] startTag[0,5]
        childNodes: Element[5,25] name="foreignObject" svg name[6,19] content[20,25] startTag[5,20]
          childNodes: Element[20,25] name="dd" name[21,23] content[24,25] startTag[20,24]
            childNodes: Text[24,25] value="x"
```

## parses {"options":{"scripting":true}}: errors

```
warning[0,5]:expected-doctype-but-got-start-tag warning[25,25]:expected-closing-tag-but-got-eof
```
