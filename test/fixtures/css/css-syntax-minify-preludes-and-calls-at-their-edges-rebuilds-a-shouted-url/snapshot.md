## tokenizes: tokens

```
delim[0,1] ident[1,2] left-curly-bracket[2,3] ident[3,13] colon[13,14] url[14,63|18,62] right-curly-bracket[63,64] end=64
```

## parses: tree

```
Stylesheet[0,64]
  rules: QualifiedRule[0,64] block[2,64]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="a"
    declarations: Declaration[3,63] name="background" name[3,13] value[14,63]
      value: Url[14,63] value="data:image/svg+xml,%3Csvg%3E%20%20%3C/svg%3E" value[18,62]
```

## prints {"mode":"beautify"}: code

```
.a {
  background: url(data:image/svg+xml,%3Csvg%3E%20%20%3C/svg%3E);
}

```

## prints {"mode":"minify"}: code

```
.a{background:url(data:image/svg+xml,<svg>%20%20</svg>)}
```

## prints {"mode":"minify","renderEmbeddedSource":"offers"}: offers

```
svg:"<svg>  </svg>"
```

## prints {"mode":"minify","renderEmbeddedSource":{"name":"answers","options":{"svg":"<svg/>"}}}: code

```
.a{background:url(data:image/svg+xml,<svg/>)}
```

## prints {"print":"processAsync","mode":"minify","renderEmbeddedSource":"offers"}: offers

```
svg:"<svg>  </svg>"
```

## prints {"print":"processAsync","mode":"minify","renderEmbeddedSource":{"name":"answers","options":{"svg":"<svg/>"},"async":true}}: code

```
.a{background:url(data:image/svg+xml,<svg/>)}
```

## prints {"mode":"minify","renderEmbeddedSource":"offers"}: code

```
.a{background:url(data:image/svg+xml,<svg>%20%20</svg>)}
```

## prints {"print":"processAsync","mode":"minify","renderEmbeddedSource":"offers"}: code

```
.a{background:url(data:image/svg+xml,<svg>%20%20</svg>)}
```

## prints {"mode":"copy"}: code

```
.a{background:URL(data:image/svg+xml,%3Csvg%3E%20%20%3C/svg%3E)}
```
