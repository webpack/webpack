## tokenizes: tokens

```
at-keyword[0,9|1,9] whitespace[9,10] number[10,11]integer whitespace[11,12] left-curly-bracket[12,13] right-curly-bracket[13,14] end=14
```

## parses: tree

```
Stylesheet[0,14]
  rules: AtRule[0,14] name="supports" name[1,9] block[12,14]
    prelude[0]: Whitespace[9,10] value=" "
    prelude[1]: Number[10,11] value=1 integer value[10,11]
    prelude[2]: Whitespace[11,12] value=" "
```

## prints {"mode":"beautify"}: code

```
@supports 1 {
}

```

## prints {"mode":"copy"}: code

```
@supports 1 {}
```
