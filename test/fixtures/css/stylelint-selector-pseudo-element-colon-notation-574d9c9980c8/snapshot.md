## tokenizes: tokens

```
ident[0,1] colon[1,2] colon[2,3] ident[3,16] whitespace[16,17] left-curly-bracket[17,18] whitespace[18,19] ident[19,24] colon[24,25] whitespace[25,26] ident[26,30] semicolon[30,31] whitespace[31,32] right-curly-bracket[32,33] end=33
```

## parses: tree

```
Stylesheet[0,33]
  rules: QualifiedRule[0,33] block[17,33]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Colon[1,2] value=":"
    prelude[2]: Colon[2,3] value=":"
    prelude[3]: Ident[3,16] value="grammar-error"
    prelude[4]: Whitespace[16,17] value=" "
    declarations: Declaration[19,30] name="color" name[19,24] value[26,30]
      value: Ident[26,30] value="pink"
```

## prints {"mode":"beautify"}: code

```
a::grammar-error {
  color: pink;
}

```

## prints {"mode":"minify"}: code

```
a::grammar-error{color:pink}
```

## prints {"mode":"copy"}: code

```
a::grammar-error { color: pink; }
```
