## tokenizes: tokens

```
attr[6,9|11,14|10,11|14,15]' open[0,16|1,5] attr[22,25|27,30|26,27|30,31]' attr[32,34|36,40|35,36|40,41]' open[16,42|17,21] end=42
```

## parses: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,42] name="body" name[1,5] content[16,42] startTag[0,16]
      attributes[0]: Attribute[6,15] name="foo" value="bar" name[6,9] value[11,14]
      attributes[1]: Attribute[32,41] name="yo" value="mama" name[32,34] value[36,40]
```

## parses: errors

```
warning[0,16]:expected-doctype-but-got-start-tag warning[16,42]:unexpected-start-tag
```

## prints {"mode":"minify"}: code

```
<body foo=bar yo=mama></body>
```

## prints {"mode":"beautify"}: code

```
<body foo="bar" yo="mama"></body>
```

## parses {"options":{"scripting":true}}: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,42] name="body" name[1,5] content[16,42] startTag[0,16]
      attributes[0]: Attribute[6,15] name="foo" value="bar" name[6,9] value[11,14]
      attributes[1]: Attribute[32,41] name="yo" value="mama" name[32,34] value[36,40]
```

## parses {"options":{"scripting":true}}: errors

```
warning[0,16]:expected-doctype-but-got-start-tag warning[16,42]:unexpected-start-tag
```
