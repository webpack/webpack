## tokenizes: tokens

```
colon[0,1] function[1,9|1,8] delim[9,10] ident[10,11] comma[11,12] delim[12,13] ident[13,14] delim[14,15] ident[15,16] right-parenthesis[16,17] left-curly-bracket[17,18] ident[18,23] colon[23,24] ident[24,27] right-curly-bracket[27,28] end=28
```

## parses: tree

```
Stylesheet[0,28]
  rules: QualifiedRule[0,28] block[17,28]
    prelude[0]: Colon[0,1] value=":"
    prelude[1]: Function[1,17] name="matches" name[1,8]
      value[0]: Delim[9,10] value="."
      value[1]: Ident[10,11] value="a"
      value[2]: Comma[11,12] value=","
      value[3]: Delim[12,13] value="."
      value[4]: Ident[13,14] value="b"
      value[5]: Delim[14,15] value="."
      value[6]: Ident[15,16] value="c"
    declarations: Declaration[18,27] name="color" name[18,23] value[24,27]
      value: Ident[24,27] value="red"
```

## prints {"mode":"beautify"}: code

```
:matches(.a,.b.c) {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
:matches(.a,.b.c){color:red}
```

## prints {"mode":"copy"}: code

```
:matches(.a,.b.c){color:red}
```
