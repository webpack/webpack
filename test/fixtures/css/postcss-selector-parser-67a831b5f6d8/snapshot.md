## tokenizes: tokens

```
ident[0,3] colon[3,4] function[4,8|4,7] colon[8,9] ident[9,13] right-parenthesis[13,14] left-curly-bracket[14,15] ident[15,20] colon[20,21] ident[21,24] right-curly-bracket[24,25] end=25
```

## parses: tree

```
Stylesheet[0,25]
  rules: QualifiedRule[0,25] block[14,25]
    prelude[0]: Ident[0,3] value="svg"
    prelude[1]: Colon[3,4] value=":"
    prelude[2]: Function[4,14] name="not" name[4,7]
      value[0]: Colon[8,9] value=":"
      value[1]: Ident[9,13] value="root"
    declarations: Declaration[15,24] name="color" name[15,20] value[21,24]
      value: Ident[21,24] value="red"
```

## prints {"mode":"beautify"}: code

```
svg:not(:root) {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
svg:not(:root){color:red}
```

## prints {"mode":"copy"}: code

```
svg:not(:root){color:red}
```
