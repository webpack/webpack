## tokenizes: tokens

```
ident[0,1] colon[1,2] function[2,19|2,18] number[19,20]integer right-parenthesis[20,21] whitespace[21,22] left-curly-bracket[22,23] right-curly-bracket[23,24] end=24
```

## parses: tree

```
Stylesheet[0,24]
  rules: QualifiedRule[0,24] block[22,24]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Colon[1,2] value=":"
    prelude[2]: Function[2,21] name="nth-last-of-type" name[2,18]
      value: Number[19,20] value=1 integer value[19,20]
    prelude[3]: Whitespace[21,22] value=" "
```

## prints {"mode":"beautify"}: code

```
a:nth-last-of-type(1) {
}

```

## prints {"mode":"copy"}: code

```
a:nth-last-of-type(1) {}
```
