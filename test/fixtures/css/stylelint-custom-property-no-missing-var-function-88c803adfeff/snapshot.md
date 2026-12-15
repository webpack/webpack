## tokenizes: tokens

```
at-keyword[0,9|1,9] whitespace[9,10] ident[10,15] comma[15,16] whitespace[16,17] ident[17,22] whitespace[22,23] left-curly-bracket[23,24] right-curly-bracket[24,25] whitespace[25,26] ident[26,27] whitespace[27,28] left-curly-bracket[28,29] whitespace[29,30] ident[30,35] colon[35,36] whitespace[36,37] ident[37,42] semicolon[42,43] whitespace[43,44] right-curly-bracket[44,45] end=45
```

## parses: tree

```
Stylesheet[0,45]
  rules[0]: AtRule[0,25] name="property" name[1,9] block[23,25]
    prelude[0]: Whitespace[9,10] value=" "
    prelude[1]: Ident[10,15] value="--foo"
    prelude[2]: Comma[15,16] value=","
    prelude[3]: Whitespace[16,17] value=" "
    prelude[4]: Ident[17,22] value="--bar"
    prelude[5]: Whitespace[22,23] value=" "
  rules[1]: QualifiedRule[26,45] block[28,45]
    prelude[0]: Ident[26,27] value="a"
    prelude[1]: Whitespace[27,28] value=" "
    declarations: Declaration[30,42] name="color" name[30,35] value[37,42]
      value: Ident[37,42] value="--bar"
```

## prints {"mode":"beautify"}: code

```
@property --foo, --bar {
}
a {
  color: --bar;
}

```

## prints {"mode":"minify"}: code

```
@property --foo,--bar{}a{color:--bar}
```

## prints {"mode":"copy"}: code

```
@property --foo, --bar {} a { color: --bar; }
```
