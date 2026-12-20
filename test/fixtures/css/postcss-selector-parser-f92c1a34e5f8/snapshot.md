## tokenizes: tokens

```
ident[0,2] whitespace[2,3] delim[3,4] whitespace[4,5] ident[5,7] whitespace[7,8] delim[8,9] whitespace[9,10] ident[10,12] left-curly-bracket[12,13] ident[13,18] colon[18,19] ident[19,22] right-curly-bracket[22,23] end=23
```

## parses: tree

```
Stylesheet[0,23]
  rules: QualifiedRule[0,23] block[12,23]
    prelude[0]: Ident[0,2] value="h1"
    prelude[1]: Whitespace[2,3] value=" "
    prelude[2]: Delim[3,4] value="+"
    prelude[3]: Whitespace[4,5] value=" "
    prelude[4]: Ident[5,7] value="h2"
    prelude[5]: Whitespace[7,8] value=" "
    prelude[6]: Delim[8,9] value=">"
    prelude[7]: Whitespace[9,10] value=" "
    prelude[8]: Ident[10,12] value="h3"
    declarations: Declaration[13,22] name="color" name[13,18] value[19,22]
      value: Ident[19,22] value="red"
```

## prints {"mode":"beautify"}: code

```
h1 + h2 > h3 {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
h1+h2>h3{color:red}
```

## prints {"mode":"copy"}: code

```
h1 + h2 > h3{color:red}
```
