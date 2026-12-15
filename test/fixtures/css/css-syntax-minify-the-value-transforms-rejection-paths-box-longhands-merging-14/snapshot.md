## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,13] colon[13,14] dimension[14,17|14,15|15,17]integer whitespace[17,18] ident[18,23] semicolon[23,24] ident[24,41] colon[41,42] ident[42,45] right-curly-bracket[45,46] end=46
```

## parses: tree

```
Stylesheet[0,46]
  rules: QualifiedRule[0,46] block[1,46]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,23] name="column-rule" name[2,13] value[14,23]
      value[0]: Dimension[14,17] name="px" value=1 integer name[15,17] value[14,15]
      value[1]: Whitespace[17,18] value=" "
      value[2]: Ident[18,23] value="solid"
    declarations[1]: Declaration[24,45] name="column-rule-color" name[24,41] value[42,45]
      value: Ident[42,45] value="red"
```

## prints {"mode":"beautify"}: code

```
a {
  column-rule: 1px solid;
  column-rule-color: red;
}

```

## prints {"mode":"minify"}: code

```
a{column-rule:1px solid red}
```

## prints {"mode":"copy"}: code

```
a{column-rule:1px solid;column-rule-color:red}
```
