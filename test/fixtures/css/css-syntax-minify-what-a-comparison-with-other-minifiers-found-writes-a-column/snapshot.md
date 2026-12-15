## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,13] colon[13,14] ident[14,18] right-curly-bracket[18,19] end=19
```

## parses: tree

```
Stylesheet[0,19]
  rules: QualifiedRule[0,19] block[1,19]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,18] name="column-rule" name[2,13] value[14,18]
      value: Ident[14,18] value="none"
```

## prints {"mode":"beautify"}: code

```
a {
  column-rule: none;
}

```

## prints {"mode":"minify"}: code

```
a{column-rule:none}
```

## prints {"mode":"copy"}: code

```
a{column-rule:none}
```
