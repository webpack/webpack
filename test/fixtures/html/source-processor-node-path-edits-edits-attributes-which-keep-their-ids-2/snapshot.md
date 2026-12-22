## tokenizes: tokens

```
open[0,5|1,4] attr[11,12|13,14] open[5,17|6,10|15,16]/ close[17,23|19,22] end=23
```

## parses: tree

```
Document[0,23]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,23] name="svg" svg name[1,4] content[5,17] startTag[0,5] endTag[17,23]
        childNodes: Element[5,17] name="path" svg selfClosing name[6,10] content[17,17] startTag[5,17]
          attributes: Attribute[11,14] name="d" value="m" name[11,12] value[13,14]
```

## parses: errors

```
warning[0,5]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<svg><path d="m" /></svg>
```

## prints {"mode":"minify"}: code

```
<svg><path d=m /></svg>
```

## prints {"mode":"copy"}: code

```
<svg><path d=m /></svg>
```

## prints {"mode":"beautify","visit":{"types":["Element"],"exit":false,"at":[{"type":"Element","name":"path","do":"insert","args":[{"Field":"attributes"},"viewbox=\"0 0 1 1\""]}]}}: code

```
<svg><path d="m" viewbox="0 0 1 1" /></svg>
```

## prints {"mode":"beautify","visit":{"types":["Element"],"exit":false,"at":[{"type":"Element","name":"path","do":"insert","args":[{"Field":"attributes"},"viewbox=\"0 0 1 1\""]}]}}: visits

```
Element[0,0]
Element[0,0]
Element[0,0]
Element[0,23]
Element[5,17] !insert
```
