## tokenizes: tokens

```
at-keyword[0,9|1,9] whitespace[9,10] ident[10,14] colon[14,15] whitespace[15,16] number[16,17]integer whitespace[17,18] left-curly-bracket[18,19] right-curly-bracket[19,20] end=20
```

## parses: tree

```
Stylesheet[0,20]
  rules: AtRule[0,20] name="supports" name[1,9] block[18,20]
    prelude[0]: Whitespace[9,10] value=" "
    prelude[1]: Ident[10,14] value="flex"
    prelude[2]: Colon[14,15] value=":"
    prelude[3]: Whitespace[15,16] value=" "
    prelude[4]: Number[16,17] value=1 integer value[16,17]
    prelude[5]: Whitespace[17,18] value=" "
```

## prints {"mode":"beautify"}: code

```
@supports flex: 1 {
}

```

## prints {"mode":"copy"}: code

```
@supports flex: 1 {}
```
