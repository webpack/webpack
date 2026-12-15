## tokenizes: tokens

```
delim[0,1] ident[1,2] left-curly-bracket[2,3] ident[3,13] colon[13,14] function[14,18|14,17] string[18,54|19,53] right-parenthesis[54,55] right-curly-bracket[55,56] end=56
```

## parses: tree

```
Stylesheet[0,56]
  rules: QualifiedRule[0,56] block[2,56]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="a"
    declarations: Declaration[3,55] name="background" name[3,13] value[14,55]
      value: Function[14,55] name="url" name[14,17]
        value: String[18,54] value="data:image/png;base64,iVBORw0KGgo=" value[19,53]
```

## prints {"mode":"beautify"}: code

```
.a {
  background: url("data:image/png;base64,iVBORw0KGgo=");
}

```

## prints {"mode":"minify"}: code

```
.a{background:url(data:image/png;base64,iVBORw0KGgo=)}
```

## prints {"mode":"minify","renderEmbeddedSource":"offers"}: code

```
.a{background:url(data:image/png;base64,iVBORw0KGgo=)}
```

## prints {"mode":"minify","renderEmbeddedSource":"as-written"}: code

```
.a{background:url(data:image/png;base64,iVBORw0KGgo=)}
```

## prints {"mode":"copy"}: code

```
.a{background:url("data:image/png;base64,iVBORw0KGgo=")}
```
