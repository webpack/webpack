## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,13] colon[13,14] ident[14,20] whitespace[20,21] ident[21,25] whitespace[25,26] ident[26,29] right-curly-bracket[29,30] end=30
```

## parses: tree

```
Stylesheet[0,30]
  rules: QualifiedRule[0,30] block[1,30]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,29] name="column-rule" name[2,13] value[14,29]
      value[0]: Ident[14,20] value="medium"
      value[1]: Whitespace[20,21] value=" "
      value[2]: Ident[21,25] value="none"
      value[3]: Whitespace[25,26] value=" "
      value[4]: Ident[26,29] value="red"
```

## prints {"mode":"beautify"}: code

```
a {
  column-rule: medium none red;
}

```

## prints {"mode":"minify"}: code

```
a{column-rule:red}
```

## prints {"mode":"copy"}: code

```
a{column-rule:medium none red}
```
