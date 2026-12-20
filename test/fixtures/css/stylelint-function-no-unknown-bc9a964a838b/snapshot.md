## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,13] colon[13,14] whitespace[14,15] function[15,21|15,20] dimension[21,24|21,22|22,24]integer right-parenthesis[24,25] semicolon[25,26] whitespace[26,27] right-curly-bracket[27,28] end=28
```

## parses: tree

```
Stylesheet[0,28]
  rules: QualifiedRule[0,28] block[2,28]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,25] name="transform" name[4,13] value[15,25]
      value: Function[15,25] name="theme" name[15,20]
        value: Dimension[21,24] name="px" value=1 integer name[22,24] value[21,22]
```

## prints {"mode":"beautify"}: code

```
a {
  transform: theme(1px);
}

```

## prints {"mode":"minify"}: code

```
a{transform:theme(1px)}
```

## prints {"mode":"copy"}: code

```
a { transform: theme(1px); }
```
