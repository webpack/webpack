## tokenizes: tokens

```
ident[0,1] colon[1,2] function[2,12|2,11] dimension[12,14|12,13|13,14]integer number[14,16]integer right-parenthesis[16,17] left-curly-bracket[17,18] ident[18,19] colon[19,20] ident[20,21] right-curly-bracket[21,22] end=22
```

## parses: tree

```
Stylesheet[0,22]
  rules: QualifiedRule[0,22] block[17,22]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Colon[1,2] value=":"
    prelude[2]: Function[2,17] name="nth-child" name[2,11]
      value[0]: Dimension[12,14] name="n" value=2 integer name[13,14] value[12,13]
      value[1]: Number[14,16] value=4 integer value[14,16]
    declarations: Declaration[18,21] name="b" name[18,19] value[20,21]
      value: Ident[20,21] value="c"
```

## prints {"mode":"beautify"}: code

```
a:nth-child(2n + 4) {
  b: c;
}

```

## prints {"mode":"minify"}: code

```
a:nth-child(2n+4){b:c}
```

## prints {"mode":"copy"}: code

```
a:nth-child(2n+4){b:c}
```
