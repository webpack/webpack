## tokenizes: tokens

```
ident[0,1] colon[1,2] ident[2,7] whitespace[7,8] left-curly-bracket[8,9] whitespace[9,10] ident[10,15] colon[15,16] whitespace[16,17] ident[17,20] semicolon[20,21] whitespace[21,22] right-curly-bracket[22,23] whitespace[23,24] ident[24,25] colon[25,26] colon[26,27] ident[27,47] whitespace[47,48] left-curly-bracket[48,49] whitespace[49,50] ident[50,55] colon[55,56] whitespace[56,57] ident[57,60] semicolon[60,61] whitespace[61,62] right-curly-bracket[62,63] end=63
```

## parses: tree

```
Stylesheet[0,63]
  rules[0]: QualifiedRule[0,23] block[8,23]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Colon[1,2] value=":"
    prelude[2]: Ident[2,7] value="hover"
    prelude[3]: Whitespace[7,8] value=" "
    declarations: Declaration[10,20] name="color" name[10,15] value[17,20]
      value: Ident[17,20] value="red"
  rules[1]: QualifiedRule[24,63] block[48,63]
    prelude[0]: Ident[24,25] value="a"
    prelude[1]: Colon[25,26] value=":"
    prelude[2]: Colon[26,27] value=":"
    prelude[3]: Ident[27,47] value="-webkit-slider-thumb"
    prelude[4]: Whitespace[47,48] value=" "
    declarations: Declaration[50,60] name="color" name[50,55] value[57,60]
      value: Ident[57,60] value="red"
```

## prints {"mode":"beautify"}: code

```
a:hover {
  color: red;
}
a::-webkit-slider-thumb {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
a:hover{color:red}a::-webkit-slider-thumb{color:red}
```

## prints {"mode":"copy"}: code

```
a:hover { color: red; } a::-webkit-slider-thumb { color: red; }
```
