## tokenizes: tokens

```
colon[0,1] ident[1,5] whitespace[5,6] left-curly-bracket[6,7] whitespace[7,8] ident[8,13] colon[13,14] whitespace[14,15] ident[15,19] semicolon[19,20] whitespace[20,21] right-curly-bracket[21,22] whitespace[22,24] ident[24,25] whitespace[25,26] left-curly-bracket[26,27] whitespace[27,28] ident[28,33] colon[33,34] whitespace[34,35] ident[35,40] comma[40,41] whitespace[41,42] ident[42,45] semicolon[45,46] whitespace[46,47] right-curly-bracket[47,48] end=48
```

## parses: tree

```
Stylesheet[0,48]
  rules[0]: QualifiedRule[0,22] block[6,22]
    prelude[0]: Colon[0,1] value=":"
    prelude[1]: Ident[1,5] value="root"
    prelude[2]: Whitespace[5,6] value=" "
    declarations: Declaration[8,19] name="--foo" name[8,13] value[15,19]
      value: Ident[15,19] value="pink"
  rules[1]: QualifiedRule[24,48] block[26,48]
    prelude[0]: Ident[24,25] value="a"
    prelude[1]: Whitespace[25,26] value=" "
    declarations: Declaration[28,45] name="color" name[28,33] value[35,45]
      value[0]: Ident[35,40] value="--foo"
      value[1]: Comma[40,41] value=","
      value[2]: Whitespace[41,42] value=" "
      value[3]: Ident[42,45] value="red"
```

## prints {"mode":"beautify"}: code

```
:root {
  --foo: pink;
}
a {
  color: --foo, red;
}

```

## prints {"mode":"minify"}: code

```
:root{--foo:pink}a{color:--foo,red}
```

## prints {"mode":"copy"}: code

```
:root { --foo: pink; }  a { color: --foo, red; }
```
