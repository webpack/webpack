## tokenizes: tokens

```
delim[0,1] ident[1,2] colon[2,3] ident[3,8] comma[8,9] delim[9,10] ident[10,11] colon[11,12] ident[12,17] left-curly-bracket[17,18] ident[18,19] colon[19,20] number[20,21]integer right-curly-bracket[21,22] delim[22,23] ident[23,24] colon[24,25] ident[25,38] left-curly-bracket[38,39] ident[39,40] colon[40,41] number[41,42]integer right-curly-bracket[42,43] delim[43,44] ident[44,45] colon[45,46] ident[46,54] left-curly-bracket[54,55] ident[55,56] colon[56,57] number[57,58]integer right-curly-bracket[58,59] end=59
```

## parses: tree

```
Stylesheet[0,59]
  rules[0]: QualifiedRule[0,22] block[17,22]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="a"
    prelude[2]: Colon[2,3] value=":"
    prelude[3]: Ident[3,8] value="hover"
    prelude[4]: Comma[8,9] value=","
    prelude[5]: Delim[9,10] value="."
    prelude[6]: Ident[10,11] value="b"
    prelude[7]: Colon[11,12] value=":"
    prelude[8]: Ident[12,17] value="hover"
    declarations: Declaration[18,21] name="x" name[18,19] value[20,21]
      value: Number[20,21] value=1 integer value[20,21]
  rules[1]: QualifiedRule[22,43] block[38,43]
    prelude[0]: Delim[22,23] value="."
    prelude[1]: Ident[23,24] value="b"
    prelude[2]: Colon[24,25] value=":"
    prelude[3]: Ident[25,38] value="-moz-any-link"
    declarations: Declaration[39,42] name="x" name[39,40] value[41,42]
      value: Number[41,42] value=1 integer value[41,42]
  rules[2]: QualifiedRule[43,59] block[54,59]
    prelude[0]: Delim[43,44] value="."
    prelude[1]: Ident[44,45] value="b"
    prelude[2]: Colon[45,46] value=":"
    prelude[3]: Ident[46,54] value="any-link"
    declarations: Declaration[55,58] name="x" name[55,56] value[57,58]
      value: Number[57,58] value=1 integer value[57,58]
```

## prints {"mode":"beautify"}: code

```
.a:hover,
.b:hover {
  x: 1;
}
.b:-moz-any-link {
  x: 1;
}
.b:any-link {
  x: 1;
}

```

## prints {"mode":"minify"}: code

```
.a:hover,.b:hover{x:1}.b:-moz-any-link{x:1}.b:any-link{x:1}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 120","firefox 120","safari 17"]}}: code

```
.a:hover,.b:any-link,.b:hover{x:1}
```

## prints {"mode":"copy"}: code

```
.a:hover,.b:hover{x:1}.b:-moz-any-link{x:1}.b:any-link{x:1}
```
