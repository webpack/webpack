## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,8] colon[8,9] whitespace[9,10] ident[10,16] whitespace[16,17] number[17,20]integer whitespace[20,21] ident[21,27] whitespace[27,28] dimension[28,32|28,30|30,32]integer whitespace[32,33] ident[33,38] semicolon[38,39] whitespace[39,40] right-curly-bracket[40,41] end=41
```

## parses: tree

```
Stylesheet[0,41]
  rules: QualifiedRule[0,41] block[2,41]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,38] name="font" name[4,8] value[10,38]
      value[0]: Ident[10,16] value="normal"
      value[1]: Whitespace[16,17] value=" "
      value[2]: Number[17,20] value=400 integer value[17,20]
      value[3]: Whitespace[20,21] value=" "
      value[4]: Ident[21,27] value="normal"
      value[5]: Whitespace[27,28] value=" "
      value[6]: Dimension[28,32] name="px" value=16 integer name[30,32] value[28,30]
      value[7]: Whitespace[32,33] value=" "
      value[8]: Ident[33,38] value="serif"
```

## prints {"mode":"beautify"}: code

```
a {
  font: normal 400 normal 16px serif;
}

```

## prints {"mode":"minify"}: code

```
a{font:400 16px serif}
```

## prints {"mode":"copy"}: code

```
a { font: normal 400 normal 16px serif; }
```
