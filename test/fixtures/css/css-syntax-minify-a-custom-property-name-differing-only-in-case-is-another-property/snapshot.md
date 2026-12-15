## tokenizes: tokens

```
delim[0,1] ident[1,2] left-curly-bracket[2,3] ident[3,8] colon[8,9] number[9,10]integer semicolon[10,11] ident[11,16] colon[16,17] number[17,18]integer semicolon[18,19] ident[19,24] colon[24,25] number[25,26]integer semicolon[26,27] ident[27,32] colon[32,33] number[33,34]integer semicolon[34,35] ident[35,45] colon[45,46] dimension[46,49|46,47|47,49]integer semicolon[49,50] ident[50,63] colon[63,64] dimension[64,67|64,65|65,67]integer right-curly-bracket[67,68] whitespace[68,69] end=69
```

## parses: tree

```
Stylesheet[0,69]
  rules: QualifiedRule[0,68] block[2,68]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="a"
    declarations[0]: Declaration[3,10] name="--Foo" name[3,8] value[9,10]
      value: Number[9,10] value=1 integer value[9,10]
    declarations[1]: Declaration[11,18] name="--foo" name[11,16] value[17,18]
      value: Number[17,18] value=2 integer value[17,18]
    declarations[2]: Declaration[19,26] name="--foo" name[19,24] value[25,26]
      value: Number[25,26] value=3 integer value[25,26]
    declarations[3]: Declaration[27,34] name="--Foo" name[27,32] value[33,34]
      value: Number[33,34] value=4 integer value[33,34]
    declarations[4]: Declaration[35,49] name="margin-top" name[35,45] value[46,49]
      value: Dimension[46,49] name="px" value=1 integer name[47,49] value[46,47]
    declarations[5]: Declaration[50,67] name="margin-bottom" name[50,63] value[64,67]
      value: Dimension[64,67] name="px" value=1 integer name[65,67] value[64,65]
```

## prints {"mode":"beautify"}: code

```
.a {
  --Foo: 1;
  --foo: 2;
  --foo: 3;
  --Foo: 4;
  margin-top: 1px;
  margin-bottom: 1px;
}

```

## prints {"mode":"minify"}: code

```
.a{--foo:3;--Foo:4;margin-top:1px;margin-bottom:1px}
```

## prints {"mode":"copy"}: code

```
.a{--Foo:1;--foo:2;--foo:3;--Foo:4;margin-top:1px;margin-bottom:1px}

```
