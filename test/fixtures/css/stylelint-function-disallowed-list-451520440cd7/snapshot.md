## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,13] colon[13,14] whitespace[14,15] function[15,26|15,25] dimension[26,29|26,27|27,29]integer right-parenthesis[29,30] semicolon[30,31] whitespace[31,32] right-curly-bracket[32,33] end=33
```

## parses: tree

```
Stylesheet[0,33]
  rules: QualifiedRule[0,33] block[2,33]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,30] name="transform" name[4,13] value[15,30]
      value: Function[15,30] name="translateY" name[15,25]
        value: Dimension[26,29] name="px" value=5 integer name[27,29] value[26,27]
```

## prints {"mode":"beautify"}: code

```
a {
  transform: translateY(5px);
}

```

## prints {"mode":"minify"}: code

```
a{transform:translateY(5px)}
```

## prints {"mode":"copy"}: code

```
a { transform: translateY(5px); }
```
