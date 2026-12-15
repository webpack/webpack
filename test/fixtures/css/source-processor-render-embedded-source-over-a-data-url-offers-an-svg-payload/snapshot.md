## tokenizes: tokens

```
delim[0,1] ident[1,2] left-curly-bracket[2,3] ident[3,13] colon[13,14] function[14,18|14,17] string[18,59|19,58] right-parenthesis[59,60] right-curly-bracket[60,61] end=61
```

## parses: tree

```
Stylesheet[0,61]
  rules: QualifiedRule[0,61] block[2,61]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="a"
    declarations: Declaration[3,60] name="background" name[3,13] value[14,60]
      value: Function[14,60] name="url" name[14,17]
        value: String[18,59] value="data:image/svg+xml,<svg>  <rect/></svg>" value[19,58]
```

## prints {"mode":"beautify"}: code

```
.a {
  background: url("data:image/svg+xml,<svg>  <rect/></svg>");
}

```

## prints {"mode":"minify"}: code

```
.a{background:url("data:image/svg+xml,<svg>  <rect/></svg>")}
```

## prints {"mode":"minify","renderEmbeddedSource":"offers"}: offers

```
svg:"<svg>  <rect/></svg>"
```

## prints {"mode":"minify","renderEmbeddedSource":{"name":"answers","options":{"svg":"<svg><rect/></svg>"}}}: code

```
.a{background:url(data:image/svg+xml,<svg><rect/></svg>)}
```

## prints {"mode":"minify","renderEmbeddedSource":{"name":"answers","options":{"svg":"<svg>%#</svg>"}}}: code

```
.a{background:url(data:image/svg+xml,<svg>%25%23</svg>)}
```

## prints {"mode":"minify","renderEmbeddedSource":{"name":"answers","options":{"svg":"<svg viewBox=\"0 0 2 2\"/>"}}}: code

```
.a{background:url('data:image/svg+xml,<svg viewBox="0 0 2 2"/>')}
```

## prints {"print":"processAsync","mode":"minify","renderEmbeddedSource":"offers"}: offers

```
svg:"<svg>  <rect/></svg>"
```

## prints {"print":"processAsync","mode":"minify","renderEmbeddedSource":{"name":"answers","options":{"svg":"<svg> <rect/></svg>"},"async":true}}: code

```
.a{background:url(data:image/svg+xml,<svg>\ <rect/></svg>)}
```

## prints {"mode":"minify","renderEmbeddedSource":"offers"}: code

```
.a{background:url("data:image/svg+xml,<svg>  <rect/></svg>")}
```

## prints {"mode":"minify","renderEmbeddedSource":"as-written"}: code

```
.a{background:url("data:image/svg+xml,<svg>  <rect/></svg>")}
```

## prints {"mode":"minify","renderEmbeddedSource":"throws"}: code

```
.a{background:url("data:image/svg+xml,<svg>  <rect/></svg>")}
```

## prints {"mode":"minify","renderEmbeddedSource":{"name":"answers","options":{"svg":null}}}: code

```
.a{background:url("data:image/svg+xml,<svg>  <rect/></svg>")}
```

## prints {"mode":"minify","renderEmbeddedSource":{"name":"answers","options":{"svg":42}}}: code

```
.a{background:url("data:image/svg+xml,<svg>  <rect/></svg>")}
```

## prints {"mode":"minify","renderEmbeddedSource":"decline"}: code

```
.a{background:url("data:image/svg+xml,<svg>  <rect/></svg>")}
```

## prints {"print":"processAsync","mode":"minify","renderEmbeddedSource":"offers"}: code

```
.a{background:url("data:image/svg+xml,<svg>  <rect/></svg>")}
```

## prints {"print":"processAsync","mode":"minify","renderEmbeddedSource":{"name":"decline","async":true}}: code

```
.a{background:url("data:image/svg+xml,<svg>  <rect/></svg>")}
```

## prints {"print":"processAsync","mode":"minify","renderEmbeddedSource":{"name":"as-written","async":true}}: code

```
.a{background:url("data:image/svg+xml,<svg>  <rect/></svg>")}
```

## prints {"mode":"copy"}: code

```
.a{background:url("data:image/svg+xml,<svg>  <rect/></svg>")}
```
