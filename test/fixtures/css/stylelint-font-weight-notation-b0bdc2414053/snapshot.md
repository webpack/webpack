## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,8] colon[8,9] whitespace[9,10] number[10,13]integer whitespace[13,14] ident[14,20] whitespace[20,21] dimension[21,25|21,23|23,25]integer whitespace[25,26] ident[26,31] semicolon[31,32] whitespace[32,33] right-curly-bracket[33,34] end=34
```

## parses: tree

```
Stylesheet[0,34]
  rules: QualifiedRule[0,34] block[2,34]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,31] name="font" name[4,8] value[10,31]
      value[0]: Number[10,13] value=400 integer value[10,13]
      value[1]: Whitespace[13,14] value=" "
      value[2]: Ident[14,20] value="normal"
      value[3]: Whitespace[20,21] value=" "
      value[4]: Dimension[21,25] name="px" value=16 integer name[23,25] value[21,23]
      value[5]: Whitespace[25,26] value=" "
      value[6]: Ident[26,31] value="serif"
```

## prints {"mode":"beautify"}: code

```
a {
  font: 400 normal 16px serif;
}

```

## prints {"mode":"minify"}: code

```
a{font:400 16px serif}
```

## prints {"mode":"copy"}: code

```
a { font: 400 normal 16px serif; }
```
