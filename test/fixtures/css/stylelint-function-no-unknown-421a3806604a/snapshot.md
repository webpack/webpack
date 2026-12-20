## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,13] colon[13,14] whitespace[14,15] function[15,24|15,23] dimension[24,27|24,25|25,27]integer right-parenthesis[27,28] semicolon[28,29] whitespace[29,30] right-curly-bracket[30,31] end=31
```

## parses: tree

```
Stylesheet[0,31]
  rules: QualifiedRule[0,31] block[2,31]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,28] name="transform" name[4,13] value[15,28]
      value: Function[15,28] name="foo-func" name[15,23]
        value: Dimension[24,27] name="px" value=1 integer name[25,27] value[24,25]
```

## prints {"mode":"beautify"}: code

```
a {
  transform: foo-func(1px);
}

```

## prints {"mode":"minify"}: code

```
a{transform:foo-func(1px)}
```

## prints {"mode":"copy"}: code

```
a { transform: foo-func(1px); }
```
