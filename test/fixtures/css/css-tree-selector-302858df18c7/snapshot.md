## tokenizes: tokens

```
colon[0,1] function[1,11|1,10] dimension[11,13|11,12|12,13]integer delim[13,14] number[14,16]integer right-parenthesis[16,17] left-curly-bracket[17,18] ident[18,23] colon[23,24] ident[24,27] right-curly-bracket[27,28] end=28
```

## parses: tree

```
Stylesheet[0,28]
  rules: QualifiedRule[0,28] block[17,28]
    prelude[0]: Colon[0,1] value=":"
    prelude[1]: Function[1,17] name="nth-child" name[1,10]
      value[0]: Dimension[11,13] name="n" value=3 integer name[12,13] value[11,12]
      value[1]: Delim[13,14] value="+"
      value[2]: Number[14,16] value=-2 integer value[14,16]
    declarations: Declaration[18,27] name="color" name[18,23] value[24,27]
      value: Ident[24,27] value="red"
```

## prints {"mode":"beautify"}: code

```
:nth-child(3n+-2) {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
:nth-child(3n+-2){color:red}
```

## prints {"mode":"copy"}: code

```
:nth-child(3n+-2){color:red}
```
