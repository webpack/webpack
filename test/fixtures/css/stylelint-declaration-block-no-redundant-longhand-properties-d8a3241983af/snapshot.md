## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,14] colon[14,15] whitespace[15,16] number[16,17]integer semicolon[17,18] whitespace[18,19] ident[19,31] colon[31,32] whitespace[32,33] number[33,34]integer semicolon[34,35] whitespace[35,36] ident[36,49] colon[49,50] whitespace[50,51] ident[51,56] semicolon[56,57] whitespace[57,58] ident[58,69] colon[69,70] whitespace[70,71] number[71,72]integer semicolon[72,73] whitespace[73,74] right-curly-bracket[74,75] end=75
```

## parses: tree

```
Stylesheet[0,75]
  rules: QualifiedRule[0,75] block[2,75]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations[0]: Declaration[4,17] name="margin-top" name[4,14] value[16,17]
      value: Number[16,17] value=0 integer value[16,17]
    declarations[1]: Declaration[19,34] name="margin-right" name[19,31] value[33,34]
      value: Number[33,34] value=0 integer value[33,34]
    declarations[2]: Declaration[36,56] name="margin-bottom" name[36,49] value[51,56]
      value: Ident[51,56] value="unset"
    declarations[3]: Declaration[58,72] name="margin-left" name[58,69] value[71,72]
      value: Number[71,72] value=0 integer value[71,72]
```

## prints {"mode":"beautify"}: code

```
a {
  margin-top: 0;
  margin-right: 0;
  margin-bottom: unset;
  margin-left: 0;
}

```

## prints {"mode":"minify"}: code

```
a{margin-top:0;margin-right:0;margin-bottom:unset;margin-left:0}
```

## prints {"mode":"copy"}: code

```
a { margin-top: 0; margin-right: 0; margin-bottom: unset; margin-left: 0; }
```
