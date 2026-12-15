## tokenizes: tokens

```
ident[0,1] colon[1,2] ident[2,7] whitespace[7,8] left-curly-bracket[8,9] whitespace[9,10] ident[10,15] colon[15,16] whitespace[16,17] ident[17,20] semicolon[20,21] whitespace[21,22] right-curly-bracket[22,23] whitespace[23,24] ident[24,25] colon[25,26] colon[26,27] ident[27,33] whitespace[33,34] left-curly-bracket[34,35] whitespace[35,36] ident[36,41] colon[41,42] whitespace[42,43] ident[43,46] semicolon[46,47] whitespace[47,48] right-curly-bracket[48,49] end=49
```

## parses: tree

```
Stylesheet[0,49]
  rules[0]: QualifiedRule[0,23] block[8,23]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Colon[1,2] value=":"
    prelude[2]: Ident[2,7] value="hover"
    prelude[3]: Whitespace[7,8] value=" "
    declarations: Declaration[10,20] name="color" name[10,15] value[17,20]
      value: Ident[17,20] value="red"
  rules[1]: QualifiedRule[24,49] block[34,49]
    prelude[0]: Ident[24,25] value="a"
    prelude[1]: Colon[25,26] value=":"
    prelude[2]: Colon[26,27] value=":"
    prelude[3]: Ident[27,33] value="before"
    prelude[4]: Whitespace[33,34] value=" "
    declarations: Declaration[36,46] name="color" name[36,41] value[43,46]
      value: Ident[43,46] value="red"
```

## prints {"mode":"beautify"}: code

```
a:hover {
  color: red;
}
a::before {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
a:before,a:hover{color:red}
```

## prints {"mode":"copy"}: code

```
a:hover { color: red; } a::before { color: red; }
```
