## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,9] colon[9,10] whitespace[10,11] function[11,15|11,14] ident[15,19] whitespace[19,20] ident[20,23] comma[23,24] whitespace[24,25] ident[25,26] comma[26,27] whitespace[27,28] ident[28,29] comma[29,30] whitespace[30,31] ident[31,32] right-parenthesis[32,33] semicolon[33,34] whitespace[34,35] right-curly-bracket[35,36] end=36
```

## parses: tree

```
Stylesheet[0,36]
  rules: QualifiedRule[0,36] block[2,36]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,33] name="color" name[4,9] value[11,33]
      value: Function[11,33] name="rgb" name[11,14]
        value[0]: Ident[15,19] value="from"
        value[1]: Whitespace[19,20] value=" "
        value[2]: Ident[20,23] value="red"
        value[3]: Comma[23,24] value=","
        value[4]: Whitespace[24,25] value=" "
        value[5]: Ident[25,26] value="r"
        value[6]: Comma[26,27] value=","
        value[7]: Whitespace[27,28] value=" "
        value[8]: Ident[28,29] value="g"
        value[9]: Comma[29,30] value=","
        value[10]: Whitespace[30,31] value=" "
        value[11]: Ident[31,32] value="b"
```

## prints {"mode":"beautify"}: code

```
a {
  color: rgb(from red, r, g, b);
}

```

## prints {"mode":"minify"}: code

```
a{color:rgb(from red,r,g,b)}
```

## prints {"mode":"copy"}: code

```
a { color: rgb(from red, r, g, b); }
```
