## tokenizes: tokens

```
ident[0,1] colon[1,2] function[2,12|2,11] number[12,13]integer right-parenthesis[13,14] left-curly-bracket[14,15] ident[15,16] colon[16,17] ident[17,18] right-curly-bracket[18,19] end=19
```

## parses: tree

```
Stylesheet[0,19]
  rules: QualifiedRule[0,19] block[14,19]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Colon[1,2] value=":"
    prelude[2]: Function[2,14] name="nth-child" name[2,11]
      value: Number[12,13] value=1 integer value[12,13]
    declarations: Declaration[15,18] name="b" name[15,16] value[17,18]
      value: Ident[17,18] value="c"
```

## prints {"mode":"beautify"}: code

```
a:nth-child(1) {
  b: c;
}

```

## prints {"mode":"minify"}: code

```
a:first-child{b:c}
```

## prints {"mode":"copy"}: code

```
a:nth-child(1){b:c}
```
