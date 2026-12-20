## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,14] colon[14,15] whitespace[15,16] ident[16,19] semicolon[19,20] whitespace[20,21] ident[21,26] colon[26,27] whitespace[27,28] ident[28,31] semicolon[31,32] whitespace[32,33] right-curly-bracket[33,34] end=34
```

## parses: tree

```
Stylesheet[0,34]
  rules: QualifiedRule[0,34] block[2,34]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations[0]: Declaration[4,19] name="background" name[4,14] value[16,19]
      value: Ident[16,19] value="red"
    declarations[1]: Declaration[21,31] name="color" name[21,26] value[28,31]
      value: Ident[28,31] value="red"
```

## prints {"mode":"beautify"}: code

```
a {
  background: red;
  color: red;
}

```

## prints {"mode":"minify"}: code

```
a{color:red;background:red}
```

## prints {"mode":"copy"}: code

```
a { background: red; color: red; }
```
