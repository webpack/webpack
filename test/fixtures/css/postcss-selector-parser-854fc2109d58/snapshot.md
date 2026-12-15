## tokenizes: tokens

```
ident[0,1] colon[1,2] function[2,8|2,7] colon[8,9] function[9,13|9,12] colon[13,14] ident[14,19] right-parenthesis[19,20] right-parenthesis[20,21] left-curly-bracket[21,22] ident[22,27] colon[27,28] ident[28,31] right-curly-bracket[31,32] end=32
```

## parses: tree

```
Stylesheet[0,32]
  rules: QualifiedRule[0,32] block[21,32]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Colon[1,2] value=":"
    prelude[2]: Function[2,21] name="where" name[2,7]
      value[0]: Colon[8,9] value=":"
      value[1]: Function[9,20] name="not" name[9,12]
        value[0]: Colon[13,14] value=":"
        value[1]: Ident[14,19] value="hover"
    declarations: Declaration[22,31] name="color" name[22,27] value[28,31]
      value: Ident[28,31] value="red"
```

## prints {"mode":"beautify"}: code

```
a:where(:not(:hover)) {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
a:where(:not(:hover)){color:red}
```

## prints {"mode":"copy"}: code

```
a:where(:not(:hover)){color:red}
```
