## tokenizes: tokens

```
delim[0,1] ident[1,2] colon[2,3] ident[3,8] comma[8,9] delim[9,10] ident[10,11] colon[11,12] ident[12,20] comma[20,21] delim[21,22] ident[22,23] colon[23,24] ident[24,29] left-curly-bracket[29,30] ident[30,31] colon[31,32] number[32,33]integer right-curly-bracket[33,34] end=34
```

## parses: tree

```
Stylesheet[0,34]
  rules: QualifiedRule[0,34] block[29,34]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="a"
    prelude[2]: Colon[2,3] value=":"
    prelude[3]: Ident[3,8] value="hover"
    prelude[4]: Comma[8,9] value=","
    prelude[5]: Delim[9,10] value="."
    prelude[6]: Ident[10,11] value="b"
    prelude[7]: Colon[11,12] value=":"
    prelude[8]: Ident[12,20] value="any-link"
    prelude[9]: Comma[20,21] value=","
    prelude[10]: Delim[21,22] value="."
    prelude[11]: Ident[22,23] value="b"
    prelude[12]: Colon[23,24] value=":"
    prelude[13]: Ident[24,29] value="hover"
    declarations: Declaration[30,33] name="x" name[30,31] value[32,33]
      value: Number[32,33] value=1 integer value[32,33]
```

## prints {"mode":"beautify"}: code

```
.a:hover,
.b:any-link,
.b:hover {
  x: 1;
}

```

## prints {"mode":"minify"}: code

```
.a:hover,.b:any-link,.b:hover{x:1}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 120","firefox 120","safari 17"]}}: code

```
.a:hover,.b:any-link,.b:hover{x:1}
```

## prints {"mode":"copy"}: code

```
.a:hover,.b:any-link,.b:hover{x:1}
```
