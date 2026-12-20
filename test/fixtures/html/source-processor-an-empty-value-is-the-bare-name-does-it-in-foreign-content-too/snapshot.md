## tokenizes: tokens

```
open[0,5|1,4] attr[11,12|14,14|13,14|14,15]" open[5,17|6,10|15,16]/ close[17,23|19,22] end=23
```

## parses: tree

```
Document[0,23]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,23] name="svg" svg name[1,4] content[5,17] startTag[0,5] endTag[17,23]
        childNodes: Element[5,17] name="rect" svg selfClosing name[6,10] content[17,17] startTag[5,17]
          attributes: Attribute[11,15] name="x" name[11,12] value[14,14]
```

## parses: errors

```
warning[0,5]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<svg><rect x="" /></svg>
```

## prints {"mode":"minify"}: code

```
<svg><rect x/></svg>
```

## prints {"mode":"copy"}: code

```
<svg><rect x=""/></svg>
```
