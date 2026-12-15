## tokenizes: tokens

```
at-keyword[0,9|1,9] whitespace[9,10] string[10,12|11,11] whitespace[12,13] left-curly-bracket[13,14] right-curly-bracket[14,15] end=15
```

## parses: tree

```
Stylesheet[0,15]
  rules: AtRule[0,15] name="supports" name[1,9] block[13,15]
    prelude[0]: Whitespace[9,10] value=" "
    prelude[1]: String[10,12] value[11,11]
    prelude[2]: Whitespace[12,13] value=" "
```

## prints {"mode":"beautify"}: code

```
@supports '' {
}

```

## prints {"mode":"copy"}: code

```
@supports '' {}
```
