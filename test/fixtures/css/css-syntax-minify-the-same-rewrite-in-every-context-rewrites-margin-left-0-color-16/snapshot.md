## tokenizes: tokens

```
delim[0,1] ident[1,2] left-curly-bracket[2,3] delim[3,4] colon[4,5] ident[5,10] left-curly-bracket[10,11] ident[11,22] colon[22,23] number[23,24]integer semicolon[24,25] ident[25,30] colon[30,31] ident[31,34] semicolon[34,35] ident[35,54] colon[54,55] dimension[55,58|55,56|56,58]integer semicolon[58,59] ident[59,66] colon[66,67] ident[67,72] right-curly-bracket[72,73] right-curly-bracket[73,74] end=74
```

## parses: tree

```
Stylesheet[0,74]
  rules: QualifiedRule[0,74] block[2,74]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="p"
    rules: QualifiedRule[3,73] block[10,73]
      prelude[0]: Delim[3,4] value="&"
      prelude[1]: Colon[4,5] value=":"
      prelude[2]: Ident[5,10] value="hover"
      declarations[0]: Declaration[11,24] name="margin-left" name[11,22] value[23,24]
        value: Number[23,24] value=0 integer value[23,24]
      declarations[1]: Declaration[25,34] name="color" name[25,30] value[31,34]
        value: Ident[31,34] value="red"
      declarations[2]: Declaration[35,58] name="margin-inline-start" name[35,54] value[55,58]
        value: Dimension[55,58] name="px" value=8 integer name[56,58] value[55,56]
      declarations[3]: Declaration[59,72] name="display" name[59,66] value[67,72]
        value: Ident[67,72] value="block"
```

## prints {"mode":"beautify"}: code

```
.p {
  &:hover {
    margin-left: 0;
    color: red;
    margin-inline-start: 8px;
    display: block;
  }
}

```

## prints {"mode":"minify"}: code

```
.p{&:hover{color:red;margin-left:0;margin-inline-start:8px;display:block}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
.p{&:hover{color:red;margin-left:0;margin-inline-start:8px;display:block}}
```

## prints {"mode":"copy"}: code

```
.p{&:hover{margin-left:0;color:red;margin-inline-start:8px;display:block}}
```
