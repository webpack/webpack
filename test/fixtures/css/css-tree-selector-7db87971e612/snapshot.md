## tokenizes: tokens

```
colon[0,1] function[1,11|1,10] dimension[11,13|11,12|12,13]integer whitespace[13,14] number[14,15]integer right-parenthesis[15,16] left-curly-bracket[16,17] ident[17,22] colon[22,23] ident[23,26] right-curly-bracket[26,27] end=27
```

## parses: tree

```
Stylesheet[0,27]
  rules: QualifiedRule[0,27] block[16,27]
    prelude[0]: Colon[0,1] value=":"
    prelude[1]: Function[1,16] name="nth-child" name[1,10]
      value[0]: Dimension[11,13] name="n" value=3 integer name[12,13] value[11,12]
      value[1]: Whitespace[13,14] value=" "
      value[2]: Number[14,15] value=1 integer value[14,15]
    declarations: Declaration[17,26] name="color" name[17,22] value[23,26]
      value: Ident[23,26] value="red"
```

## prints {"mode":"beautify"}: code

```
:nth-child(3n 1) {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
:nth-child(3n 1){color:red}
```

## prints {"mode":"copy"}: code

```
:nth-child(3n 1){color:red}
```
