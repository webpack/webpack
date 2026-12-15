## tokenizes: tokens

```
delim[0,1] ident[1,2] left-curly-bracket[2,3] ident[3,13] colon[13,14] function[14,18|14,17] string[18,46|19,45] right-parenthesis[46,47] right-curly-bracket[47,48] end=48
```

## parses: tree

```
Stylesheet[0,48]
  rules: QualifiedRule[0,48] block[2,48]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="a"
    declarations: Declaration[3,47] name="background" name[3,13] value[14,47]
      value: Function[14,47] name="url" name[14,17]
        value: String[18,46] value="data:text/css,a{color:red}" value[19,45]
```

## prints {"mode":"beautify"}: code

```
.a {
  background: url("data:text/css,a{color:red}");
}

```

## prints {"mode":"minify"}: code

```
.a{background:url(data:text/css,a{color:red})}
```

## prints {"mode":"minify","renderEmbeddedSource":"offers"}: offers

```
css:"a{color:red}"
```

## prints {"mode":"minify","renderEmbeddedSource":"offers"}: code

```
.a{background:url(data:text/css,a{color:red})}
```

## prints {"mode":"minify","renderEmbeddedSource":"as-written"}: code

```
.a{background:url(data:text/css,a{color:red})}
```

## prints {"mode":"copy"}: code

```
.a{background:url("data:text/css,a{color:red}")}
```
