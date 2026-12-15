## tokenizes: tokens

```
ident[0,1] colon[1,2] ident[2,7] whitespace[7,8] left-curly-bracket[8,9] whitespace[9,10] ident[10,15] colon[15,16] whitespace[16,17] ident[17,20] semicolon[20,21] whitespace[21,22] right-curly-bracket[22,23] whitespace[23,24] ident[24,25] whitespace[25,26] left-curly-bracket[26,27] whitespace[27,28] ident[28,33] colon[33,34] whitespace[34,35] ident[35,38] semicolon[38,39] whitespace[39,40] right-curly-bracket[40,41] whitespace[41,42] end=42
```

## parses: tree

```
Stylesheet[0,42]
  rules[0]: QualifiedRule[0,23] block[8,23]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Colon[1,2] value=":"
    prelude[2]: Ident[2,7] value="hover"
    prelude[3]: Whitespace[7,8] value=" "
    declarations: Declaration[10,20] name="color" name[10,15] value[17,20]
      value: Ident[17,20] value="red"
  rules[1]: QualifiedRule[24,41] block[26,41]
    prelude[0]: Ident[24,25] value="a"
    prelude[1]: Whitespace[25,26] value=" "
    declarations: Declaration[28,38] name="color" name[28,33] value[35,38]
      value: Ident[35,38] value="red"
```

## prints {"mode":"beautify"}: code

```
a:hover {
  color: red;
}
a {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
a,a:hover{color:red}
```

## prints {"mode":"copy"}: code

```
a:hover { color: red; } a { color: red; } 
```
