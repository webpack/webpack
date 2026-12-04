## tokenizes: tokens

```
open[0,10|1,9] text[10,11] end=11
```

## parses: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,11] name="frameset" name[1,9] content[10,11] startTag[0,10]
```

## parses: errors

```
warning[0,10]:expected-doctype-but-got-start-tag warning[10,11]:unexpected-char-in-frameset warning[11,11]:eof-in-frameset
```

## prints {"mode":"minify"}: code

```
<frameset></frameset>
```

## prints {"mode":"beautify","fragmentContext":"svg desc"}: code

```
X
```

## parses {"options":{"fragmentContext":"svg desc","scripting":true}}: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes: Text[10,11] value="X"
```

## parses {"options":{"fragmentContext":"svg desc","scripting":true}}: errors

```
warning[0,10]:unexpected-start-tag
```

## parses {"options":{"fragmentContext":"svg desc"},"check":{"fixture":"fragmentTree"}}: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes: Text[10,11] value="X"
```

## parses {"options":{"fragmentContext":"svg desc"},"check":{"fixture":"fragmentTree"}}: errors

```
warning[0,10]:unexpected-start-tag
```

## parses {"options":{"fragmentContext":"svg desc"},"check":{"fixture":"fragmentTree"}}: check

```
{"asserted":["childNodes: Text[10,11] value=\"X\""]}
```
