## tokenizes: tokens

```
colon[0,1] function[1,13|1,12] dimension[13,15|13,14|14,15]integer number[15,17]integer right-parenthesis[17,18] left-curly-bracket[18,19] ident[19,24] colon[24,25] ident[25,28] right-curly-bracket[28,29] end=29
```

## parses: tree

```
Stylesheet[0,29]
  rules: QualifiedRule[0,29] block[18,29]
    prelude[0]: Colon[0,1] value=":"
    prelude[1]: Function[1,18] name="nth-of-type" name[1,12]
      value[0]: Dimension[13,15] name="n" value=2 integer name[14,15] value[13,14]
      value[1]: Number[15,17] value=1 integer value[15,17]
    declarations: Declaration[19,28] name="color" name[19,24] value[25,28]
      value: Ident[25,28] value="red"
```

## prints {"mode":"beautify"}: code

```
:nth-of-type(2n + 1) {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
:nth-of-type(odd){color:red}
```

## prints {"mode":"copy"}: code

```
:nth-of-type(2n+1){color:red}
```
