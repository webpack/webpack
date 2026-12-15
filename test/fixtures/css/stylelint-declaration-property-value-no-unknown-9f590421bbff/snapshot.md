## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,15] colon[15,16] whitespace[16,17] ident[17,22] comma[22,23] whitespace[23,24] ident[24,29] semicolon[29,30] whitespace[30,31] right-curly-bracket[31,32] end=32
```

## parses: tree

```
Stylesheet[0,32]
  rules: QualifiedRule[0,32] block[2,32]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,29] name="anchor-name" name[4,15] value[17,29]
      value[0]: Ident[17,22] value="--bar"
      value[1]: Comma[22,23] value=","
      value[2]: Whitespace[23,24] value=" "
      value[3]: Ident[24,29] value="--qux"
```

## prints {"mode":"beautify"}: code

```
a {
  anchor-name: --bar, --qux;
}

```

## prints {"mode":"minify"}: code

```
a{anchor-name:--bar,--qux}
```

## prints {"mode":"copy"}: code

```
a { anchor-name: --bar, --qux; }
```
