## tokenizes: tokens

```
ident[0,2] delim[2,3] whitespace[3,4] ident[4,6] whitespace[6,7] delim[7,8] ident[8,10] left-curly-bracket[10,11] ident[11,16] colon[16,17] ident[17,20] right-curly-bracket[20,21] end=21
```

## parses: tree

```
Stylesheet[0,21]
  rules: QualifiedRule[0,21] block[10,21]
    prelude[0]: Ident[0,2] value="h1"
    prelude[1]: Delim[2,3] value="+"
    prelude[2]: Whitespace[3,4] value=" "
    prelude[3]: Ident[4,6] value="h2"
    prelude[4]: Whitespace[6,7] value=" "
    prelude[5]: Delim[7,8] value=">"
    prelude[6]: Ident[8,10] value="h3"
    declarations: Declaration[11,20] name="color" name[11,16] value[17,20]
      value: Ident[17,20] value="red"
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
h1+ h2 >h3{color:red}
```
