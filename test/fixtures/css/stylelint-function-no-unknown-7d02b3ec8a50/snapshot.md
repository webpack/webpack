## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,13] colon[13,14] whitespace[14,15] function[15,23|15,22] dimension[23,26|23,24|24,26]integer right-parenthesis[26,27] semicolon[27,28] whitespace[28,29] right-curly-bracket[29,30] end=30
```

## parses: tree

```
Stylesheet[0,30]
  rules: QualifiedRule[0,30] block[2,30]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,27] name="transform" name[4,13] value[15,27]
      value: Function[15,27] name="unknown" name[15,22]
        value: Dimension[23,26] name="px" value=1 integer name[24,26] value[23,24]
```

## prints {"mode":"beautify"}: code

```
a {
  transform: unknown(1px);
}

```

## prints {"mode":"minify"}: code

```
a{transform:unknown(1px)}
```

## prints {"mode":"copy"}: code

```
a { transform: unknown(1px); }
```
