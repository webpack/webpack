## tokenizes: tokens

```
at-keyword[0,10|1,10] whitespace[10,11] ident[11,12] left-curly-bracket[12,13] right-curly-bracket[13,14] end=14
```

## parses: tree

```
Stylesheet[0,14]
  rules: AtRule[0,14] name="keyframes" name[1,10] block[12,14]
    prelude[0]: Whitespace[10,11] value=" "
    prelude[1]: Ident[11,12] value="k"
```

## prints {"mode":"beautify"}: code

```
@keyframes k {
}

```

## prints {"mode":"minify"}: code

```
@keyframes k{}
```

## prints {"mode":"copy"}: code

```
@keyframes k{}
```
