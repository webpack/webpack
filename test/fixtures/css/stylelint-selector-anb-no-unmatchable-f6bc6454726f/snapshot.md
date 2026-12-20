## tokenizes: tokens

```
ident[0,1] colon[1,2] function[2,17|2,16] number[17,18]integer right-parenthesis[18,19] whitespace[19,20] left-curly-bracket[20,21] right-curly-bracket[21,22] end=22
```

## parses: tree

```
Stylesheet[0,22]
  rules: QualifiedRule[0,22] block[20,22]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Colon[1,2] value=":"
    prelude[2]: Function[2,19] name="nth-last-child" name[2,16]
      value: Number[17,18] value=1 integer value[17,18]
    prelude[3]: Whitespace[19,20] value=" "
```

## prints {"mode":"beautify"}: code

```
a:nth-last-child(1) {
}

```

## prints {"mode":"copy"}: code

```
a:nth-last-child(1) {}
```
