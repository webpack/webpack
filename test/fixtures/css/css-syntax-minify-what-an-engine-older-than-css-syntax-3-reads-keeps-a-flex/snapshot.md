## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,6] colon[6,7] number[7,8]integer whitespace[8,9] number[9,10]integer whitespace[10,11] percentage[11,13|11,12]integer right-curly-bracket[13,14] ident[14,15] left-curly-bracket[15,16] ident[16,20] colon[20,21] number[21,22]integer whitespace[22,23] number[23,24]integer whitespace[24,25] dimension[25,28|25,26|26,28]integer right-curly-bracket[28,29] ident[29,30] left-curly-bracket[30,31] ident[31,35] colon[35,36] number[36,37]integer whitespace[37,38] number[38,39]integer whitespace[39,40] ident[40,44] right-curly-bracket[44,45] end=45
```

## parses: tree

```
Stylesheet[0,45]
  rules[0]: QualifiedRule[0,14] block[1,14]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,13] name="flex" name[2,6] value[7,13]
      value[0]: Number[7,8] value=1 integer value[7,8]
      value[1]: Whitespace[8,9] value=" "
      value[2]: Number[9,10] value=1 integer value[9,10]
      value[3]: Whitespace[10,11] value=" "
      value[4]: Percentage[11,13] value=0 integer value[11,12]
  rules[1]: QualifiedRule[14,29] block[15,29]
    prelude: Ident[14,15] value="b"
    declarations: Declaration[16,28] name="flex" name[16,20] value[21,28]
      value[0]: Number[21,22] value=1 integer value[21,22]
      value[1]: Whitespace[22,23] value=" "
      value[2]: Number[23,24] value=1 integer value[23,24]
      value[3]: Whitespace[24,25] value=" "
      value[4]: Dimension[25,28] name="px" value=0 integer name[26,28] value[25,26]
  rules[2]: QualifiedRule[29,45] block[30,45]
    prelude: Ident[29,30] value="c"
    declarations: Declaration[31,44] name="flex" name[31,35] value[36,44]
      value[0]: Number[36,37] value=0 integer value[36,37]
      value[1]: Whitespace[37,38] value=" "
      value[2]: Number[38,39] value=0 integer value[38,39]
      value[3]: Whitespace[39,40] value=" "
      value[4]: Ident[40,44] value="auto"
```

## prints {"mode":"beautify"}: code

```
a {
  flex: 1 1 0%;
}
b {
  flex: 1 1 0px;
}
c {
  flex: 0 0 auto;
}

```

## prints {"mode":"minify"}: code

```
a{flex:1}b{flex:0px}c{flex:none}
```

## prints {"mode":"minify","environment":{"browsers":["ie 11"]}}: code

```
a{flex:1 1 0%}b{flex:1 1 0px}c{flex:none}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 140"]}}: code

```
a{flex:1}b{flex:0px}c{flex:none}
```

## prints {"mode":"copy"}: code

```
a{flex:1 1 0%}b{flex:1 1 0px}c{flex:0 0 auto}
```
