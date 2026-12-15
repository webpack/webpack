## tokenizes: tokens

```
delim[0,1] ident[1,2] colon[2,3] function[3,6|3,5] colon[6,7] function[7,11|7,10] delim[11,12] ident[12,13] right-parenthesis[13,14] right-parenthesis[14,15] delim[15,16] delim[16,17] ident[17,18] left-curly-bracket[18,19] ident[19,20] colon[20,21] number[21,22]integer right-curly-bracket[22,23] end=23
```

## parses: tree

```
Stylesheet[0,23]
  rules: QualifiedRule[0,23] block[18,23]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="v"
    prelude[2]: Colon[2,3] value=":"
    prelude[3]: Function[3,15] name="is" name[3,5]
      value[0]: Colon[6,7] value=":"
      value[1]: Function[7,14] name="has" name[7,10]
        value[0]: Delim[11,12] value="."
        value[1]: Ident[12,13] value="a"
    prelude[4]: Delim[15,16] value="~"
    prelude[5]: Delim[16,17] value="."
    prelude[6]: Ident[17,18] value="s"
    declarations: Declaration[19,22] name="x" name[19,20] value[21,22]
      value: Number[21,22] value=1 integer value[21,22]
```

## prints {"mode":"beautify"}: code

```
.v:is(:has(.a)) ~ .s {
  x: 1;
}

```

## prints {"mode":"minify"}: code

```
.v:has(.a)~.s{x:1}
```

## prints {"mode":"copy"}: code

```
.v:is(:has(.a))~.s{x:1}
```
