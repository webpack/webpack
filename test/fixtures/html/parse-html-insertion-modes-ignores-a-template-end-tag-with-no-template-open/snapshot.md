## tokenizes: tokens

```
open[0,5|1,4] close[5,16|7,15] close[16,22|18,21] end=22
```

## parses: tree

```
Document[0,22]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,22] name="div" name[1,4] content[5,16] startTag[0,5] endTag[16,22]
```

## parses: errors

```
warning[0,5]:expected-doctype-but-got-start-tag warning[5,16]:unexpected-end-tag
```

## prints {"mode":"beautify"}: code

```
<div></div>
```

## prints {"mode":"copy"}: code

```
<div></template></div>
```
