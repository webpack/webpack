## tokenizes: tokens

```
at-keyword[0,10|1,10] whitespace[10,11] number[11,12]integer whitespace[12,13] left-curly-bracket[13,14] right-curly-bracket[14,15] end=15
```

## parses: tree

```
Stylesheet[0,15]
  rules: AtRule[0,15] name="container" name[1,10] block[13,15]
    prelude[0]: Whitespace[10,11] value=" "
    prelude[1]: Number[11,12] value=1 integer value[11,12]
    prelude[2]: Whitespace[12,13] value=" "
```

## prints {"mode":"beautify"}: code

```
@container 1 {
}

```

## prints {"mode":"copy"}: code

```
@container 1 {}
```
