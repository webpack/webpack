## tokenizes: tokens

```
ident[0,1] colon[1,2] function[2,19|2,18] number[19,20]integer right-parenthesis[20,21] left-curly-bracket[21,22] ident[22,23] colon[23,24] ident[24,25] right-curly-bracket[25,26] end=26
```

## parses: tree

```
Stylesheet[0,26]
  rules: QualifiedRule[0,26] block[21,26]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Colon[1,2] value=":"
    prelude[2]: Function[2,21] name="nth-last-of-type" name[2,18]
      value: Number[19,20] value=1 integer value[19,20]
    declarations: Declaration[22,25] name="b" name[22,23] value[24,25]
      value: Ident[24,25] value="c"
```

## prints {"mode":"beautify"}: code

```
a:nth-last-of-type(1) {
  b: c;
}

```

## prints {"mode":"minify"}: code

```
a:last-of-type{b:c}
```

## prints {"mode":"copy"}: code

```
a:nth-last-of-type(1){b:c}
```
