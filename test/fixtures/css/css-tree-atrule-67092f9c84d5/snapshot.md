## tokenizes: tokens

```
at-keyword[0,7|1,7] whitespace[7,8] left-curly-bracket[8,9] end=9
```

## parses: tree

```
Stylesheet[0,9]
  rules: AtRule[0,9] name="atrule" name[1,7] block[8,9]
    prelude: Whitespace[7,8] value=" "
```

## prints {"mode":"beautify"}: code

```
@atrule {
}

```

## prints {"mode":"minify"}: code

```
@atrule{}
```

## prints {"mode":"copy"}: code

```
@atrule {
```
