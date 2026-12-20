## tokenizes: tokens

```
delim[0,1] ident[1,2] left-curly-bracket[2,3] ident[3,13] colon[13,14] url[14,73|18,72] right-curly-bracket[73,74] end=74
```

## parses: tree

```
Stylesheet[0,74]
  rules: QualifiedRule[0,74] block[2,74]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="a"
    declarations: Declaration[3,73] name="background" name[3,13] value[14,73]
      value: Url[14,73] value="data:image/svg+xml;base64,PHN2Zz4gIDxyZWN0Lz48L3N2Zz4=" value[18,72]
```

## prints {"mode":"beautify"}: code

```
.a {
  background: url(data:image/svg+xml;base64,PHN2Zz4gIDxyZWN0Lz48L3N2Zz4=);
}

```

## prints {"mode":"minify"}: code

```
.a{background:url(data:image/svg+xml;base64,PHN2Zz4gIDxyZWN0Lz48L3N2Zz4=)}
```

## prints {"mode":"minify","renderEmbeddedSource":"offers"}: offers

```
svg:"<svg>  <rect/></svg>"
```

## prints {"mode":"minify","renderEmbeddedSource":{"name":"answers","options":{"svg":"<svg><rect/></svg>"}}}: code

```
.a{background:url(data:image/svg+xml;base64,PHN2Zz48cmVjdC8+PC9zdmc+)}
```

## prints {"mode":"minify","renderEmbeddedSource":"offers"}: code

```
.a{background:url(data:image/svg+xml;base64,PHN2Zz4gIDxyZWN0Lz48L3N2Zz4=)}
```

## prints {"mode":"minify","renderEmbeddedSource":"as-written"}: code

```
.a{background:url(data:image/svg+xml;base64,PHN2Zz4gIDxyZWN0Lz48L3N2Zz4=)}
```

## prints {"mode":"minify","renderEmbeddedSource":"throws"}: code

```
.a{background:url(data:image/svg+xml;base64,PHN2Zz4gIDxyZWN0Lz48L3N2Zz4=)}
```

## prints {"mode":"copy"}: code

```
.a{background:url(data:image/svg+xml;base64,PHN2Zz4gIDxyZWN0Lz48L3N2Zz4=)}
```
