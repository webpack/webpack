## tokenizes: tokens

```
ident[0,1] colon[1,2] function[2,12|2,11] number[12,13]integer right-parenthesis[13,14] comma[14,15] whitespace[15,16] ident[16,17] colon[17,18] function[18,28|18,27] number[28,29]integer right-parenthesis[29,30] whitespace[30,31] left-curly-bracket[31,32] right-curly-bracket[32,33] end=33
```

## parses: tree

```
Stylesheet[0,33]
  rules: QualifiedRule[0,33] block[31,33]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Colon[1,2] value=":"
    prelude[2]: Function[2,14] name="nth-child" name[2,11]
      value: Number[12,13] value=0 integer value[12,13]
    prelude[3]: Comma[14,15] value=","
    prelude[4]: Whitespace[15,16] value=" "
    prelude[5]: Ident[16,17] value="a"
    prelude[6]: Colon[17,18] value=":"
    prelude[7]: Function[18,30] name="nth-child" name[18,27]
      value: Number[28,29] value=1 integer value[28,29]
    prelude[8]: Whitespace[30,31] value=" "
```

## prints {"mode":"beautify"}: code

```
a:nth-child(0),
a:nth-child(1) {
}

```

## prints {"mode":"copy"}: code

```
a:nth-child(0), a:nth-child(1) {}
```
