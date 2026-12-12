## tokenizes: tokens

```
delim[0,1] ident[1,2] left-curly-bracket[2,3] ident[3,13] colon[13,14] function[14,18|14,17] string[18,51|19,50] right-parenthesis[51,52] right-curly-bracket[52,53] end=53
```

## parses: tree

```
Stylesheet[0,53]
  rules: QualifiedRule[0,53] block[2,53]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="a"
    declarations: Declaration[3,52] name="background" name[3,13] value[14,52]
      value: Function[14,52] name="url" name[14,17]
        value: String[18,51] value="data:application/json,{\"a\":1}" value[19,50]
```

## prints {"mode":"beautify"}: code

```
.a {
  background: url("data:application/json,{\"a\":1}");
}
```

## prints {"mode":"minify"}: code

```
.a{background:url('data:application/json,{"a":1}')}
```

## prints {"mode":"minify","renderEmbeddedSource":"offers"}: offers

```
json:"{\"a\":1}"
```

## prints {"mode":"minify","renderEmbeddedSource":"offers"}: code

```
.a{background:url('data:application/json,{"a":1}')}
```

## prints {"mode":"minify","renderEmbeddedSource":"as-written"}: code

```
.a{background:url('data:application/json,{"a":1}')}
```

## prints {"mode":"copy"}: code

```
.a{background:url("data:application/json,{\"a\":1}")}
```
