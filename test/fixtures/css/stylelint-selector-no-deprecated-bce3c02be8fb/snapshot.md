## tokenizes: tokens

```
ident[0,1] colon[1,2] function[2,12|2,11] number[12,13]integer right-parenthesis[13,14] whitespace[14,15] delim[15,16] ident[16,26] whitespace[26,27] left-curly-bracket[27,28] right-curly-bracket[28,29] end=29
```

## parses: tree

```
Stylesheet[0,29]
  rules: QualifiedRule[0,29] block[27,29]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Colon[1,2] value=":"
    prelude[2]: Function[2,14] name="nth-child" name[2,11]
      value: Number[12,13] value=1 integer value[12,13]
    prelude[3]: Whitespace[14,15] value=" "
    prelude[4]: Delim[15,16] value="."
    prelude[5]: Ident[16,26] value="user-error"
    prelude[6]: Whitespace[26,27] value=" "
```

## prints {"mode":"beautify"}: code

```
a:nth-child(1) .user-error {
}

```

## prints {"mode":"copy"}: code

```
a:nth-child(1) .user-error {}
```
