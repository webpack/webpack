## tokenizes: tokens

```
delim[0,1] ident[1,2] colon[2,3] ident[3,9] colon[9,10] function[10,13|10,12] colon[13,14] ident[14,19] right-parenthesis[19,20] whitespace[20,21] delim[21,22] ident[22,23] colon[23,24] ident[24,29] left-curly-bracket[29,30] ident[30,31] colon[31,32] number[32,33]integer right-curly-bracket[33,34] end=34
```

## parses: tree

```
Stylesheet[0,34]
  rules: QualifiedRule[0,34] block[29,34]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="a"
    prelude[2]: Colon[2,3] value=":"
    prelude[3]: Ident[3,9] value="before"
    prelude[4]: Colon[9,10] value=":"
    prelude[5]: Function[10,20] name="is" name[10,12]
      value[0]: Colon[13,14] value=":"
      value[1]: Ident[14,19] value="hover"
    prelude[6]: Whitespace[20,21] value=" "
    prelude[7]: Delim[21,22] value="."
    prelude[8]: Ident[22,23] value="b"
    prelude[9]: Colon[23,24] value=":"
    prelude[10]: Ident[24,29] value="hover"
    declarations: Declaration[30,33] name="x" name[30,31] value[32,33]
      value: Number[32,33] value=1 integer value[32,33]
```

## prints {"mode":"beautify"}: code

```
.a:before:is(:hover) .b:hover {
  x: 1;
}

```

## prints {"mode":"minify"}: code

```
.a:before:is(:hover) .b:hover{x:1}
```

## prints {"mode":"copy"}: code

```
.a:before:is(:hover) .b:hover{x:1}
```
