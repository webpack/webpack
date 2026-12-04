## tokenizes: tokens

```
attr[6,9|11,14|10,11|14,15]" attr[16,18|20,24|19,20|24,25]" open[0,26|1,5] close[26,33|28,32] end=33
```

## parses: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,33] name="body" name[1,5] content[26,26] startTag[0,26] endTag[26,33]
      attributes[0]: Attribute[6,15] name="foo" value="bar" name[6,9] value[11,14]
      attributes[1]: Attribute[16,25] name="yo" value="mama" name[16,18] value[20,24]
```

## parses: errors

```
warning[0,26]:expected-doctype-but-got-start-tag
```

## prints {"mode":"minify"}: code

```
<body foo=bar yo=mama></body>
```

## parses {"options":{"scripting":true}}: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,33] name="body" name[1,5] content[26,26] startTag[0,26] endTag[26,33]
      attributes[0]: Attribute[6,15] name="foo" value="bar" name[6,9] value[11,14]
      attributes[1]: Attribute[16,25] name="yo" value="mama" name[16,18] value[20,24]
```

## parses {"options":{"scripting":true}}: errors

```
warning[0,26]:expected-doctype-but-got-start-tag
```
