## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,12] colon[12,13] number[13,14]integer whitespace[14,15] number[15,16]integer whitespace[16,17] number[17,18]integer whitespace[18,19] number[19,20]integer whitespace[20,21] ident[21,24] comma[24,25] dimension[25,28|25,26|26,28]integer whitespace[28,29] dimension[29,32|29,30|30,32]integer whitespace[32,33] number[33,34]integer whitespace[34,35] number[35,36]integer whitespace[36,37] ident[37,41] right-curly-bracket[41,42] end=42
```

## parses: tree

```
Stylesheet[0,42]
  rules: QualifiedRule[0,42] block[1,42]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,41] name="box-shadow" name[2,12] value[13,41]
      value[0]: Number[13,14] value=0 integer value[13,14]
      value[1]: Whitespace[14,15] value=" "
      value[2]: Number[15,16] value=0 integer value[15,16]
      value[3]: Whitespace[16,17] value=" "
      value[4]: Number[17,18] value=0 integer value[17,18]
      value[5]: Whitespace[18,19] value=" "
      value[6]: Number[19,20] value=0 integer value[19,20]
      value[7]: Whitespace[20,21] value=" "
      value[8]: Ident[21,24] value="red"
      value[9]: Comma[24,25] value=","
      value[10]: Dimension[25,28] name="px" value=1 integer name[26,28] value[25,26]
      value[11]: Whitespace[28,29] value=" "
      value[12]: Dimension[29,32] name="px" value=1 integer name[30,32] value[29,30]
      value[13]: Whitespace[32,33] value=" "
      value[14]: Number[33,34] value=0 integer value[33,34]
      value[15]: Whitespace[34,35] value=" "
      value[16]: Number[35,36] value=0 integer value[35,36]
      value[17]: Whitespace[36,37] value=" "
      value[18]: Ident[37,41] value="blue"
```

## prints {"mode":"beautify"}: code

```
a {
  box-shadow:
    0 0 0 0 red,
    1px 1px 0 0 blue;
}

```

## prints {"mode":"minify"}: code

```
a{box-shadow:0 0 red,1px 1px blue}
```

## prints {"mode":"copy"}: code

```
a{box-shadow:0 0 0 0 red,1px 1px 0 0 blue}
```
