## tokenizes: tokens

```
delim[0,1] ident[1,2] colon[2,3] colon[3,4] ident[4,10] colon[10,11] function[11,14|11,13] colon[14,15] ident[15,20] right-parenthesis[20,21] whitespace[21,22] delim[22,23] ident[23,24] colon[24,25] function[25,28|25,27] colon[28,29] ident[29,34] right-parenthesis[34,35] left-curly-bracket[35,36] ident[36,37] colon[37,38] number[38,39]integer right-curly-bracket[39,40] end=40
```

## parses: tree

```
Stylesheet[0,40]
  rules: QualifiedRule[0,40] block[35,40]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="a"
    prelude[2]: Colon[2,3] value=":"
    prelude[3]: Colon[3,4] value=":"
    prelude[4]: Ident[4,10] value="before"
    prelude[5]: Colon[10,11] value=":"
    prelude[6]: Function[11,21] name="is" name[11,13]
      value[0]: Colon[14,15] value=":"
      value[1]: Ident[15,20] value="hover"
    prelude[7]: Whitespace[21,22] value=" "
    prelude[8]: Delim[22,23] value="."
    prelude[9]: Ident[23,24] value="b"
    prelude[10]: Colon[24,25] value=":"
    prelude[11]: Function[25,35] name="is" name[25,27]
      value[0]: Colon[28,29] value=":"
      value[1]: Ident[29,34] value="hover"
    declarations: Declaration[36,39] name="x" name[36,37] value[38,39]
      value: Number[38,39] value=1 integer value[38,39]
```

## prints {"mode":"beautify"}: code

```
.a::before:is(:hover) .b:is(:hover) {
  x: 1;
}

```

## prints {"mode":"minify"}: code

```
.a:before:is(:hover) .b:hover{x:1}
```

## prints {"mode":"copy"}: code

```
.a::before:is(:hover) .b:is(:hover){x:1}
```
