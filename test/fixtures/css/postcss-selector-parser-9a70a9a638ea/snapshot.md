## tokenizes: tokens

```
whitespace[0,2] delim[2,3] ident[3,5] whitespace[5,8] comma[8,9] whitespace[9,11] delim[11,12] ident[12,14] whitespace[14,17] left-curly-bracket[17,18] ident[18,23] colon[23,24] ident[24,27] right-curly-bracket[27,28] end=28
```

## parses: tree

```
Stylesheet[0,28]
  rules: QualifiedRule[2,28] block[17,28]
    prelude[0]: Delim[2,3] value="."
    prelude[1]: Ident[3,5] value="h1"
    prelude[2]: Whitespace[5,8] value="   "
    prelude[3]: Comma[8,9] value=","
    prelude[4]: Whitespace[9,11] value="  "
    prelude[5]: Delim[11,12] value="."
    prelude[6]: Ident[12,14] value="h2"
    prelude[7]: Whitespace[14,17] value="   "
    declarations: Declaration[18,27] name="color" name[18,23] value[24,27]
      value: Ident[24,27] value="red"
```

## prints {"mode":"beautify"}: code

```
.h1 , .h2 {
  color: red;
}
```

## prints {"mode":"minify"}: code

```
.h1,.h2{color:red}
```

## prints {"mode":"copy"}: code

```
  .h1   ,  .h2   {color:red}
```
