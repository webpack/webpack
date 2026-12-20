## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,12] colon[12,13] whitespace[13,14] ident[14,20] whitespace[20,21] ident[21,25] whitespace[25,26] ident[26,32] semicolon[32,33] whitespace[33,34] right-curly-bracket[34,35] end=35
```

## parses: tree

```
Stylesheet[0,35]
  rules: QualifiedRule[0,35] block[2,35]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,32] name="overflow" name[4,12] value[14,32]
      value[0]: Ident[14,20] value="hidden"
      value[1]: Whitespace[20,21] value=" "
      value[2]: Ident[21,25] value="auto"
      value[3]: Whitespace[25,26] value=" "
      value[4]: Ident[26,32] value="scroll"
```

## prints {"mode":"beautify"}: code

```
a {
  overflow: hidden auto scroll;
}

```

## prints {"mode":"minify"}: code

```
a{overflow:hidden auto scroll}
```

## prints {"mode":"copy"}: code

```
a { overflow: hidden auto scroll; }
```
