## tokenizes: tokens

```
ident[0,1] colon[1,2] function[2,12|2,11] number[12,14]integer right-parenthesis[14,15] left-curly-bracket[15,16] ident[16,17] colon[17,18] ident[18,19] right-curly-bracket[19,20] end=20
```

## parses: tree

```
Stylesheet[0,20]
  rules: QualifiedRule[0,20] block[15,20]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Colon[1,2] value=":"
    prelude[2]: Function[2,15] name="nth-child" name[2,11]
      value: Number[12,14] value=3 integer value[12,14]
    declarations: Declaration[16,19] name="b" name[16,17] value[18,19]
      value: Ident[18,19] value="c"
```

## prints {"mode":"beautify"}: code

```
a:nth-child(+3) {
  b: c;
}

```

## prints {"mode":"minify"}: code

```
a:nth-child(3){b:c}
```

## prints {"mode":"copy"}: code

```
a:nth-child(+3){b:c}
```
