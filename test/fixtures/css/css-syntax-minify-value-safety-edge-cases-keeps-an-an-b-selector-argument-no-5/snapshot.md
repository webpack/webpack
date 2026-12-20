## tokenizes: tokens

```
ident[0,1] colon[1,2] function[2,12|2,11] number[12,32]integer right-parenthesis[32,33] left-curly-bracket[33,34] ident[34,35] colon[35,36] ident[36,37] right-curly-bracket[37,38] end=38
```

## parses: tree

```
Stylesheet[0,38]
  rules: QualifiedRule[0,38] block[33,38]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Colon[1,2] value=":"
    prelude[2]: Function[2,33] name="nth-child" name[2,11]
      value: Number[12,32] value=100000000000000000000 integer value[12,32]
    declarations: Declaration[34,37] name="b" name[34,35] value[36,37]
      value: Ident[36,37] value="c"
```

## prints {"mode":"beautify"}: code

```
a:nth-child(99999999999999999999) {
  b: c;
}

```

## prints {"mode":"minify"}: code

```
a:nth-child(99999999999999999999){b:c}
```

## prints {"mode":"copy"}: code

```
a:nth-child(99999999999999999999){b:c}
```
