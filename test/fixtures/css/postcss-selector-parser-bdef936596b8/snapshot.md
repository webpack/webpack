## tokenizes: tokens

```
whitespace[0,2] ident[2,4] whitespace[4,7] comma[7,8] whitespace[8,10] ident[10,12] whitespace[12,15] left-curly-bracket[15,16] ident[16,21] colon[21,22] ident[22,25] right-curly-bracket[25,26] end=26
```

## parses: tree

```
Stylesheet[0,26]
  rules: QualifiedRule[2,26] block[15,26]
    prelude[0]: Ident[2,4] value="h1"
    prelude[1]: Whitespace[4,7] value="   "
    prelude[2]: Comma[7,8] value=","
    prelude[3]: Whitespace[8,10] value="  "
    prelude[4]: Ident[10,12] value="h2"
    prelude[5]: Whitespace[12,15] value="   "
    declarations: Declaration[16,25] name="color" name[16,21] value[22,25]
      value: Ident[22,25] value="red"
```

## prints {"mode":"beautify"}: code

```
h1 , h2 {
  color: red;
}
```

## prints {"mode":"minify"}: code

```
h1,h2{color:red}
```

## prints {"mode":"copy"}: code

```
  h1   ,  h2   {color:red}
```
