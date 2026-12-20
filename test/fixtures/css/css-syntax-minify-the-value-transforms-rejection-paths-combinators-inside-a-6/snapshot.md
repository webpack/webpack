## tokenizes: tokens

```
colon[0,1] function[1,11|1,10] dimension[11,13|11,12|12,13]integer whitespace[13,14] delim[14,15] whitespace[15,16] number[16,17]integer right-parenthesis[17,18] left-curly-bracket[18,19] ident[19,24] colon[24,25] ident[25,28] right-curly-bracket[28,29] end=29
```

## parses: tree

```
Stylesheet[0,29]
  rules: QualifiedRule[0,29] block[18,29]
    prelude[0]: Colon[0,1] value=":"
    prelude[1]: Function[1,18] name="nth-child" name[1,10]
      value[0]: Dimension[11,13] name="n" value=2 integer name[12,13] value[11,12]
      value[1]: Whitespace[13,14] value=" "
      value[2]: Delim[14,15] value="+"
      value[3]: Whitespace[15,16] value=" "
      value[4]: Number[16,17] value=3 integer value[16,17]
    declarations: Declaration[19,28] name="color" name[19,24] value[25,28]
      value: Ident[25,28] value="red"
```

## prints {"mode":"beautify"}: code

```
:nth-child(2n + 3) {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
:nth-child(2n+3){color:red}
```

## prints {"mode":"copy"}: code

```
:nth-child(2n + 3){color:red}
```
