## tokenizes: tokens

```
at-keyword[0,10|1,10] whitespace[10,11] ident[11,15] colon[15,16] whitespace[16,17] number[17,18]integer whitespace[18,19] left-curly-bracket[19,20] right-curly-bracket[20,21] end=21
```

## parses: tree

```
Stylesheet[0,21]
  rules: AtRule[0,21] name="container" name[1,10] block[19,21]
    prelude[0]: Whitespace[10,11] value=" "
    prelude[1]: Ident[11,15] value="flex"
    prelude[2]: Colon[15,16] value=":"
    prelude[3]: Whitespace[16,17] value=" "
    prelude[4]: Number[17,18] value=1 integer value[17,18]
    prelude[5]: Whitespace[18,19] value=" "
```

## prints {"mode":"beautify"}: code

```
@container flex: 1 {
}

```

## prints {"mode":"copy"}: code

```
@container flex: 1 {}
```
