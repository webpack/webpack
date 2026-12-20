## tokenizes: tokens

```
colon[0,1] function[1,11|1,10] dimension[11,14|11,12|12,14]integer whitespace[14,15] ident[15,16] right-parenthesis[16,17] left-curly-bracket[17,18] ident[18,23] colon[23,24] ident[24,27] right-curly-bracket[27,28] end=28
```

## parses: tree

```
Stylesheet[0,28]
  rules: QualifiedRule[0,28] block[17,28]
    prelude[0]: Colon[0,1] value=":"
    prelude[1]: Function[1,17] name="nth-child" name[1,10]
      value[0]: Dimension[11,14] name="n-" value=3 integer name[12,14] value[11,12]
      value[1]: Whitespace[14,15] value=" "
      value[2]: Ident[15,16] value="n"
    declarations: Declaration[18,27] name="color" name[18,23] value[24,27]
      value: Ident[24,27] value="red"
```

## prints {"mode":"beautify"}: code

```
:nth-child(3n- n) {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
:nth-child(3n- n){color:red}
```

## prints {"mode":"copy"}: code

```
:nth-child(3n- n){color:red}
```
