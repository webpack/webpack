## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,12] colon[12,13] whitespace[13,14] ident[14,20] whitespace[20,21] comment[21,34|23,32|21,23]/* whitespace[34,35] ident[35,42] semicolon[42,43] whitespace[43,44] right-curly-bracket[44,45] end=45
```

## parses: tree

```
Stylesheet[0,45]
  rules: QualifiedRule[0,45] block[2,45]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,42] name="overflow" name[4,12] value[14,42]
      value[0]: Ident[14,20] value="hidden"
      value[1]: Whitespace[20,21] value=" "
      value[2]: Whitespace[34,35] value=" "
      value[3]: Ident[35,42] value="overlay"
```

## prints {"mode":"beautify"}: code

```
a {
  overflow: hidden /* comment */ overlay;
}

```

## prints {"mode":"minify"}: code

```
a{overflow:hidden overlay}
```

## prints {"mode":"copy"}: code

```
a { overflow: hidden /* comment */ overlay; }
```
