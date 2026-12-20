## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,19] colon[19,20] ident[20,26] semicolon[26,27] ident[27,44] colon[44,45] ident[45,51] semicolon[51,52] ident[52,69] colon[69,70] ident[70,83] right-curly-bracket[83,84] end=84
```

## parses: tree

```
Stylesheet[0,84]
  rules: QualifiedRule[0,84] block[1,84]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,26] name="column-rule-width" name[2,19] value[20,26]
      value: Ident[20,26] value="medium"
    declarations[1]: Declaration[27,51] name="column-rule-style" name[27,44] value[45,51]
      value: Ident[45,51] value="groove"
    declarations[2]: Declaration[52,83] name="column-rule-color" name[52,69] value[70,83]
      value: Ident[70,83] value="rebeccapurple"
```

## prints {"mode":"beautify"}: code

```
a {
  column-rule-width: medium;
  column-rule-style: groove;
  column-rule-color: rebeccapurple;
}

```

## prints {"mode":"minify"}: code

```
a{column-rule:groove#639}
```

## prints {"mode":"copy"}: code

```
a{column-rule-width:medium;column-rule-style:groove;column-rule-color:rebeccapurple}
```
