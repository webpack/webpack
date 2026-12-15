## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,19] colon[19,20] ident[20,26] semicolon[26,27] ident[27,32] colon[32,33] ident[33,36] semicolon[36,37] ident[37,54] colon[54,55] ident[55,61] semicolon[61,62] ident[62,79] colon[79,80] ident[80,93] right-curly-bracket[93,94] end=94
```

## parses: tree

```
Stylesheet[0,94]
  rules: QualifiedRule[0,94] block[1,94]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,26] name="column-rule-width" name[2,19] value[20,26]
      value: Ident[20,26] value="medium"
    declarations[1]: Declaration[27,36] name="color" name[27,32] value[33,36]
      value: Ident[33,36] value="red"
    declarations[2]: Declaration[37,61] name="column-rule-style" name[37,54] value[55,61]
      value: Ident[55,61] value="groove"
    declarations[3]: Declaration[62,93] name="column-rule-color" name[62,79] value[80,93]
      value: Ident[80,93] value="rebeccapurple"
```

## prints {"mode":"beautify"}: code

```
a {
  column-rule-width: medium;
  color: red;
  column-rule-style: groove;
  column-rule-color: rebeccapurple;
}

```

## prints {"mode":"minify"}: code

```
a{column-rule:groove#639;color:red}
```

## prints {"mode":"copy"}: code

```
a{column-rule-width:medium;color:red;column-rule-style:groove;column-rule-color:rebeccapurple}
```
