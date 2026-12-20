## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,9] colon[9,10] function[10,14|10,13] number[14,15]integer whitespace[15,16] number[16,17]integer whitespace[17,18] number[18,19]integer right-parenthesis[19,20] whitespace[20,21] delim[21,22] ident[22,31] right-curly-bracket[31,32] end=32
```

## parses: tree

```
Stylesheet[0,32]
  rules: QualifiedRule[0,32] block[1,32]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,31] name="color" important name[2,9] value[10,20]
      value: Function[10,20] name="rgb" name[10,13]
        value[0]: Number[14,15] value=1 integer value[14,15]
        value[1]: Whitespace[15,16] value=" "
        value[2]: Number[16,17] value=2 integer value[16,17]
        value[3]: Whitespace[17,18] value=" "
        value[4]: Number[18,19] value=3 integer value[18,19]
```

## prints {"mode":"beautify"}: code

```
a {
  c\6flor: rgb(1 2 3) !important;
}

```

## prints {"mode":"minify"}: code

```
a{color:#010203!important}
```

## prints {"mode":"copy"}: code

```
a{c\6flor:rgb(1 2 3) !important}
```
