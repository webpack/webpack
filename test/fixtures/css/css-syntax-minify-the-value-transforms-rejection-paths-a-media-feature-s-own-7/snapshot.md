## tokenizes: tokens

```
ident[0,2] colon[2,3] function[3,13|3,12] dimension[13,15|13,14|14,15]integer number[15,17]integer right-parenthesis[17,18] left-curly-bracket[18,19] ident[19,24] colon[24,25] ident[25,28] right-curly-bracket[28,29] end=29
```

## parses: tree

```
Stylesheet[0,29]
  rules: QualifiedRule[0,29] block[18,29]
    prelude[0]: Ident[0,2] value="li"
    prelude[1]: Colon[2,3] value=":"
    prelude[2]: Function[3,18] name="nth-child" name[3,12]
      value[0]: Dimension[13,15] name="n" value=2 integer name[14,15] value[13,14]
      value[1]: Number[15,17] value=3 integer value[15,17]
    declarations: Declaration[19,28] name="color" name[19,24] value[25,28]
      value: Ident[25,28] value="red"
```

## prints {"mode":"beautify"}: code

```
li:nth-child(2n + 3) {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
li:nth-child(2n+3){color:red}
```

## prints {"mode":"copy"}: code

```
li:nth-child(2n+3){color:red}
```
