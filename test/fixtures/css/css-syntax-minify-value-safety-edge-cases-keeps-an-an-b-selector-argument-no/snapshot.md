## tokenizes: tokens

```
ident[0,1] colon[1,2] function[2,17|2,16] ident[17,19] number[19,21]integer right-parenthesis[21,22] left-curly-bracket[22,23] ident[23,24] colon[24,25] ident[25,26] right-curly-bracket[26,27] end=27
```

## parses: tree

```
Stylesheet[0,27]
  rules: QualifiedRule[0,27] block[22,27]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Colon[1,2] value=":"
    prelude[2]: Function[2,22] name="nth-last-child" name[2,16]
      value[0]: Ident[17,19] value="-n"
      value[1]: Number[19,21] value=3 integer value[19,21]
    declarations: Declaration[23,26] name="b" name[23,24] value[25,26]
      value: Ident[25,26] value="c"
```

## prints {"mode":"beautify"}: code

```
a:nth-last-child(-n + 3) {
  b: c;
}

```

## prints {"mode":"minify"}: code

```
a:nth-last-child(-n+3){b:c}
```

## prints {"mode":"copy"}: code

```
a:nth-last-child(-n+3){b:c}
```
