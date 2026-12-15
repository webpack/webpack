## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,9] colon[9,10] whitespace[10,11] ident[11,14] semicolon[14,15] whitespace[15,16] right-curly-bracket[16,17] whitespace[17,18] ident[18,19] colon[19,20] colon[20,21] ident[21,26] whitespace[26,27] left-curly-bracket[27,28] whitespace[28,29] ident[29,34] colon[34,35] whitespace[35,36] ident[36,39] semicolon[39,40] whitespace[40,41] right-curly-bracket[41,42] end=42
```

## parses: tree

```
Stylesheet[0,42]
  rules[0]: QualifiedRule[0,17] block[2,17]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,14] name="color" name[4,9] value[11,14]
      value: Ident[11,14] value="red"
  rules[1]: QualifiedRule[18,42] block[27,42]
    prelude[0]: Ident[18,19] value="a"
    prelude[1]: Colon[19,20] value=":"
    prelude[2]: Colon[20,21] value=":"
    prelude[3]: Ident[21,26] value="after"
    prelude[4]: Whitespace[26,27] value=" "
    declarations: Declaration[29,39] name="color" name[29,34] value[36,39]
      value: Ident[36,39] value="red"
```

## prints {"mode":"beautify"}: code

```
a {
  color: red;
}
a::after {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
a,a:after{color:red}
```

## prints {"mode":"copy"}: code

```
a { color: red; } a::after { color: red; }
```
