## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,13] colon[13,14] whitespace[14,15] function[15,22|15,21] dimension[22,29|22,25|25,29]integer right-parenthesis[29,30] semicolon[30,31] whitespace[31,32] right-curly-bracket[32,33] end=33
```

## parses: tree

```
Stylesheet[0,33]
  rules: QualifiedRule[0,33] block[2,33]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,30] name="transform" name[4,13] value[15,30]
      value: Function[15,30] name="rotate" name[15,21]
        value: Dimension[22,29] name="grad" value=100 integer name[25,29] value[22,25]
```

## prints {"mode":"beautify"}: code

```
a {
  transform: rotate(100grad);
}

```

## prints {"mode":"minify"}: code

```
a{transform:rotate(90deg)}
```

## prints {"mode":"copy"}: code

```
a { transform: rotate(100grad); }
```
