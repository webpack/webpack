## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,9] colon[9,10] whitespace[10,11] ident[11,14] semicolon[14,15] whitespace[15,16] right-curly-bracket[16,17] whitespace[17,18] ident[18,19] colon[19,20] ident[20,25] whitespace[25,26] left-curly-bracket[26,27] whitespace[27,28] ident[28,33] colon[33,34] whitespace[34,35] ident[35,38] semicolon[38,39] whitespace[39,40] right-curly-bracket[40,41] end=41
```

## parses: tree

```
Stylesheet[0,41]
  rules[0]: QualifiedRule[0,17] block[2,17]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,14] name="color" name[4,9] value[11,14]
      value: Ident[11,14] value="red"
  rules[1]: QualifiedRule[18,41] block[26,41]
    prelude[0]: Ident[18,19] value="a"
    prelude[1]: Colon[19,20] value=":"
    prelude[2]: Ident[20,25] value="hover"
    prelude[3]: Whitespace[25,26] value=" "
    declarations: Declaration[28,38] name="color" name[28,33] value[35,38]
      value: Ident[35,38] value="red"
```

## prints {"mode":"beautify"}: code

```
a {
  color: red;
}
a:hover {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
a,a:hover{color:red}
```

## prints {"mode":"copy"}: code

```
a { color: red; } a:hover { color: red; }
```
