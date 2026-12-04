## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,12] colon[12,13] function[13,17|13,16] string[17,50|18,49] right-parenthesis[50,51] right-curly-bracket[51,52] end=52
```

## parses: tree

```
Stylesheet[0,52]
  rules: QualifiedRule[0,52] block[1,52]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,51] name="background" name[2,12] value[13,51]
      value: Function[13,51] name="url" name[13,16]
        value: String[17,50] value="data:image/svg+xml,<svg>x</svg>" value[18,49]
```

## prints {"mode":"minify"}: code

```
a{background:url(data:image/svg+xml,<svg>x</svg>)}
```

## prints {"print":"cssMinify","renderEmbeddedSource":"offers"}: code

```
a{background:url(data:image/svg+xml,<svg>x</svg>)}
── map
{"version":3,"file":"index.css","sources":["index.css"],"sourcesContent":["a{background:url(\"data:image/svg+xml,<svg>x</svg>\")}"],"names":[],"mappings":"AAAA"}
```

## prints {"print":"cssMinify","renderEmbeddedSource":"offers"}: offers

```
svg:"<svg>x</svg>"
```

## prints {"print":"cssMinify","renderEmbeddedSource":{"name":"answers","options":{"svg":"<svg>é</svg>"},"async":true}}: code

```
@charset "UTF-8";a{background:url(data:image/svg+xml,<svg>é</svg>)}
── map
{"version":3,"file":"index.css","sources":["index.css"],"sourcesContent":["a{background:url(\"data:image/svg+xml,<svg>x</svg>\")}"],"names":[],"mappings":"iBAAA"}
```

## prints {"print":"cssMinify","renderEmbeddedSource":{"name":"answers","options":{"svg":"<svg>y</svg>"},"async":true}}: code

```
a{background:url(data:image/svg+xml,<svg>y</svg>)}
── map
{"version":3,"file":"index.css","sources":["index.css"],"sourcesContent":["a{background:url(\"data:image/svg+xml,<svg>x</svg>\")}"],"names":[],"mappings":"AAAA"}
```
