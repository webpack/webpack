## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,12] colon[12,13] function[13,17|13,16] string[17,57|18,56] right-parenthesis[57,58] right-curly-bracket[58,59] end=59
```

## parses: tree

```
Stylesheet[0,59]
  rules: QualifiedRule[0,59] block[1,59]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,58] name="background" name[2,12] value[13,58]
      value: Function[13,58] name="url" name[13,16]
        value: String[17,57] value="data:image/svg+xml,%3Csvg%3E%3C/svg%3E" value[18,56]
```

## prints {"mode":"beautify"}: code

```
a {
  background: url("data:image/svg+xml,%3Csvg%3E%3C/svg%3E");
}

```

## prints {"mode":"minify"}: code

```
a{background:url(data:image/svg+xml,<svg></svg>)}
```

## prints {"mode":"minify","transforms":{"normalizeQuotes":false}}: code

```
a{background:url("data:image/svg+xml,<svg></svg>")}
```

## prints {"mode":"minify","renderEmbeddedSource":"offers"}: offers

```
svg:"<svg></svg>"
```

## prints {"mode":"minify","renderEmbeddedSource":{"name":"answers","options":{"svg":"<svg id=r></svg>"}}}: code

```
a{background:url(data:image/svg+xml,<svg\ id=r></svg>)}
```

## prints {"mode":"minify","transforms":{"normalizeQuotes":false},"renderEmbeddedSource":"offers"}: code

```
a{background:url("data:image/svg+xml,<svg></svg>")}
```

## prints {"mode":"minify","transforms":{"normalizeQuotes":false},"renderEmbeddedSource":"offers"}: offers

```
svg:"<svg></svg>"
```

## prints {"mode":"minify","transforms":{"normalizeQuotes":false},"renderEmbeddedSource":{"name":"answers","options":{"svg":"<svg id=r></svg>"}}}: code

```
a{background:url("data:image/svg+xml,<svg id=r></svg>")}
```

## prints {"mode":"minify","renderEmbeddedSource":"offers"}: code

```
a{background:url(data:image/svg+xml,<svg></svg>)}
```

## prints {"mode":"copy"}: code

```
a{background:url("data:image/svg+xml,%3Csvg%3E%3C/svg%3E")}
```
