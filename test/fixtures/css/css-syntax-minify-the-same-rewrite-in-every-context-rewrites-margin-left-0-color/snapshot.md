## tokenizes: tokens

```
delim[0,1] ident[1,2] left-curly-bracket[2,3] ident[3,14] colon[14,15] number[15,16]integer semicolon[16,17] ident[17,22] colon[22,23] ident[23,26] semicolon[26,27] ident[27,46] colon[46,47] dimension[47,50|47,48|48,50]integer semicolon[50,51] ident[51,58] colon[58,59] ident[59,64] right-curly-bracket[64,65] end=65
```

## parses: tree

```
Stylesheet[0,65]
  rules: QualifiedRule[0,65] block[2,65]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="a"
    declarations[0]: Declaration[3,16] name="margin-left" name[3,14] value[15,16]
      value: Number[15,16] value=0 integer value[15,16]
    declarations[1]: Declaration[17,26] name="color" name[17,22] value[23,26]
      value: Ident[23,26] value="red"
    declarations[2]: Declaration[27,50] name="margin-inline-start" name[27,46] value[47,50]
      value: Dimension[47,50] name="px" value=8 integer name[48,50] value[47,48]
    declarations[3]: Declaration[51,64] name="display" name[51,58] value[59,64]
      value: Ident[59,64] value="block"
```

## prints {"mode":"beautify"}: code

```
.a {
  margin-left: 0;
  color: red;
  margin-inline-start: 8px;
  display: block;
}

```

## prints {"mode":"minify"}: code

```
.a{color:red;margin-left:0;margin-inline-start:8px;display:block}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
.a{color:red;margin-left:0;margin-inline-start:8px;display:block}
```

## prints {"mode":"copy"}: code

```
.a{margin-left:0;color:red;margin-inline-start:8px;display:block}
```
