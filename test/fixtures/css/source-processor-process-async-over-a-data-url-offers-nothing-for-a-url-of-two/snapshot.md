## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,12] colon[12,13] function[13,17|13,16] string[17,44|18,43] whitespace[44,45] string[45,48|46,47] right-parenthesis[48,49] right-curly-bracket[49,50] end=50
```

## parses: tree

```
Stylesheet[0,50]
  rules: QualifiedRule[0,50] block[1,50]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,49] name="background" name[2,12] value[13,49]
      value: Function[13,49] name="url" name[13,16]
        value[0]: String[17,44] value="data:image/svg+xml,<svg/>" value[18,43]
        value[1]: Whitespace[44,45] value=" "
        value[2]: String[45,48] value="x" value[46,47]
```

## prints {"mode":"beautify"}: code

```
a {
  background: url("data:image/svg+xml,<svg/>" "x");
}

```

## prints {"mode":"minify"}: code

```
a{background:url("data:image/svg+xml,<svg/>" "x")}
```

## prints {"print":"processAsync","mode":"minify","renderEmbeddedSource":"offers"}: code

```
a{background:url("data:image/svg+xml,<svg/>" "x")}
```

## prints {"print":"processAsync","mode":"minify","renderEmbeddedSource":{"name":"as-written","async":true}}: code

```
a{background:url("data:image/svg+xml,<svg/>" "x")}
```

## prints {"mode":"minify","renderEmbeddedSource":"offers"}: code

```
a{background:url("data:image/svg+xml,<svg/>" "x")}
```

## prints {"mode":"copy"}: code

```
a{background:url("data:image/svg+xml,<svg/>" "x")}
```
