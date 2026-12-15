## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,14] colon[14,15] whitespace[15,16] ident[16,19] semicolon[19,20] whitespace[20,21] ident[21,37] colon[37,38] whitespace[38,39] ident[39,42] semicolon[42,43] whitespace[43,44] right-curly-bracket[44,45] end=45
```

## parses: tree

```
Stylesheet[0,45]
  rules: QualifiedRule[0,45] block[2,45]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations[0]: Declaration[4,19] name="background" name[4,14] value[16,19]
      value: Ident[16,19] value="red"
    declarations[1]: Declaration[21,42] name="background-color" name[21,37] value[39,42]
      value: Ident[39,42] value="red"
```

## prints {"mode":"beautify"}: code

```
a {
  background: red;
  background-color: red;
}

```

## prints {"mode":"minify"}: code

```
a{background:red;background-color:red}
```

## prints {"mode":"copy"}: code

```
a { background: red; background-color: red; }
```
