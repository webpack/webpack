## tokenizes: tokens

```
delim[0,1] ident[1,2] colon[2,3] function[3,6|3,5] colon[6,7] ident[7,12] right-parenthesis[12,13] colon[13,14] colon[14,15] ident[15,21] left-curly-bracket[21,22] ident[22,23] colon[23,24] number[24,25]integer right-curly-bracket[25,26] end=26
```

## parses: tree

```
Stylesheet[0,26]
  rules: QualifiedRule[0,26] block[21,26]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="a"
    prelude[2]: Colon[2,3] value=":"
    prelude[3]: Function[3,13] name="is" name[3,5]
      value[0]: Colon[6,7] value=":"
      value[1]: Ident[7,12] value="hover"
    prelude[4]: Colon[13,14] value=":"
    prelude[5]: Colon[14,15] value=":"
    prelude[6]: Ident[15,21] value="before"
    declarations: Declaration[22,25] name="x" name[22,23] value[24,25]
      value: Number[24,25] value=1 integer value[24,25]
```

## prints {"mode":"beautify"}: code

```
.a:is(:hover)::before {
  x: 1;
}

```

## prints {"mode":"minify"}: code

```
.a:hover:before{x:1}
```

## prints {"mode":"copy"}: code

```
.a:is(:hover)::before{x:1}
```
