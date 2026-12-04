## tokenizes: tokens

```
close[0,7|2,6] comment[7,15|11,12|7,11]<!-- open[15,25|16,24] close[25,36|27,35] end=36
```

## parses: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Comment[7,15] value="x"
    childNodes[2]: Element[15,25] name="frameset" name[16,24] content[25,25] startTag[15,25]
```

## parses: errors

```
warning[0,7]:expected-doctype-but-got-end-tag
```

## prints {"mode":"minify"}: code

```
</head><frameset></frameset>
```

## parses {"options":{"scripting":true}}: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Comment[7,15] value="x"
    childNodes[2]: Element[15,25] name="frameset" name[16,24] content[25,25] startTag[15,25]
```

## parses {"options":{"scripting":true}}: errors

```
warning[0,7]:expected-doctype-but-got-end-tag
```
