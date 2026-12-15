## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,13] colon[13,14] whitespace[14,15] function[15,28|15,27] dimension[28,31|28,29|29,31]integer right-parenthesis[31,32] semicolon[32,33] whitespace[33,34] right-curly-bracket[34,35] end=35
```

## parses: tree

```
Stylesheet[0,35]
  rules: QualifiedRule[0,35] block[2,35]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,32] name="transform" name[4,13] value[15,32]
      value: Function[15,32] name="theme-custom" name[15,27]
        value: Dimension[28,31] name="px" value=1 integer name[29,31] value[28,29]
```

## prints {"mode":"beautify"}: code

```
a {
  transform: theme-custom(1px);
}

```

## prints {"mode":"minify"}: code

```
a{transform:theme-custom(1px)}
```

## prints {"mode":"copy"}: code

```
a { transform: theme-custom(1px); }
```
