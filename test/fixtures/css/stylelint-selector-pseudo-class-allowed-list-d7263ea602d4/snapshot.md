## tokenizes: tokens

```
ident[0,1] colon[1,2] function[2,12|2,11] number[12,13]integer right-parenthesis[13,14] colon[14,15] colon[15,16] ident[16,22] whitespace[22,23] left-curly-bracket[23,24] right-curly-bracket[24,25] end=25
```

## parses: tree

```
Stylesheet[0,25]
  rules: QualifiedRule[0,25] block[23,25]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Colon[1,2] value=":"
    prelude[2]: Function[2,14] name="nth-child" name[2,11]
      value: Number[12,13] value=5 integer value[12,13]
    prelude[3]: Colon[14,15] value=":"
    prelude[4]: Colon[15,16] value=":"
    prelude[5]: Ident[16,22] value="before"
    prelude[6]: Whitespace[22,23] value=" "
```

## prints {"mode":"beautify"}: code

```
a:nth-child(5)::before {
}

```

## prints {"mode":"copy"}: code

```
a:nth-child(5)::before {}
```
