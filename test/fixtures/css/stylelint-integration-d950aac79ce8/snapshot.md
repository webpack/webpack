## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,18] colon[18,19] whitespace[19,20] ident[20,23] semicolon[23,24] whitespace[24,25] right-curly-bracket[25,26] whitespace[26,27] ident[27,28] whitespace[28,29] left-curly-bracket[29,30] whitespace[30,31] ident[31,45] colon[45,46] whitespace[46,47] ident[47,50] semicolon[50,51] whitespace[51,52] right-curly-bracket[52,53] end=53
```

## parses: tree

```
Stylesheet[0,53]
  rules[0]: QualifiedRule[0,26] block[2,26]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,23] name="animation-name" name[4,18] value[20,23]
      value: Ident[20,23] value="bar"
  rules[1]: QualifiedRule[27,53] block[29,53]
    prelude[0]: Ident[27,28] value="b"
    prelude[1]: Whitespace[28,29] value=" "
    declarations: Declaration[31,50] name="animation-name" name[31,45] value[47,50]
      value: Ident[47,50] value="baz"
```

## prints {"mode":"beautify"}: code

```
a {
  animation-name: bar;
}
b {
  animation-name: baz;
}

```

## prints {"mode":"minify"}: code

```
a{animation-name:bar}b{animation-name:baz}
```

## prints {"mode":"copy"}: code

```
a { animation-name: bar; } b { animation-name: baz; }
```
