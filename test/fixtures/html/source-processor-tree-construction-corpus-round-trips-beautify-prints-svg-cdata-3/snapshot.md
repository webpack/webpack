## tokenizes: tokens

```
open[0,10|1,9] close[10,21|12,20] end=21
```

## parses: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,10] name="frameset" name[1,9] content[10,10] startTag[0,10]
```

## parses: errors

```
warning[0,10]:expected-doctype-but-got-start-tag
```

## prints {"mode":"minify"}: code

```
<frameset></frameset>
```

## parses {"options":{"scripting":true}}: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,10] name="frameset" name[1,9] content[10,10] startTag[0,10]
```

## parses {"options":{"scripting":true}}: errors

```
warning[0,10]:expected-doctype-but-got-start-tag
```
