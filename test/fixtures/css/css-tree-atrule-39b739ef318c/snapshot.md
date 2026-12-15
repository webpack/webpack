## tokenizes: tokens

```
at-keyword[0,9|1,9] whitespace[9,10] left-parenthesis[10,11] ident[11,15] colon[15,16] number[16,17]integer right-parenthesis[17,18] left-curly-bracket[18,19] right-curly-bracket[19,20] end=20
```

## parses: tree

```
Stylesheet[0,20]
  rules: AtRule[0,20] name="SuppOrts" name[1,9] block[18,20]
    prelude[0]: Whitespace[9,10] value=" "
    prelude[1]: SimpleBlock[10,18] value="("
      value[0]: Ident[11,15] value="flex"
      value[1]: Colon[15,16] value=":"
      value[2]: Number[16,17] value=1 integer value[16,17]
```

## prints {"mode":"beautify"}: code

```
@supports (flex: 1) {
}

```

## prints {"mode":"copy"}: code

```
@SuppOrts (flex:1){}
```
