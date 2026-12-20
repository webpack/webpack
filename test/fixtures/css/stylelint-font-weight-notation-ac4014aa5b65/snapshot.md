## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,8] colon[8,9] whitespace[9,10] number[10,13]integer whitespace[13,14] dimension[14,18|14,16|16,18]integer whitespace[18,19] ident[19,24] semicolon[24,25] whitespace[25,26] right-curly-bracket[26,27] end=27
```

## parses: tree

```
Stylesheet[0,27]
  rules: QualifiedRule[0,27] block[2,27]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,24] name="font" name[4,8] value[10,24]
      value[0]: Number[10,13] value=400 integer value[10,13]
      value[1]: Whitespace[13,14] value=" "
      value[2]: Dimension[14,18] name="px" value=16 integer name[16,18] value[14,16]
      value[3]: Whitespace[18,19] value=" "
      value[4]: Ident[19,24] value="serif"
```

## prints {"mode":"beautify"}: code

```
a {
  font: 400 16px serif;
}

```

## prints {"mode":"minify"}: code

```
a{font:400 16px serif}
```

## prints {"mode":"copy"}: code

```
a { font: 400 16px serif; }
```
