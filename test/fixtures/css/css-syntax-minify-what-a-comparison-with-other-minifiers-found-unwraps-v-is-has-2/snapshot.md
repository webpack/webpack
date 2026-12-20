## tokenizes: tokens

```
delim[0,1] ident[1,2] colon[2,3] function[3,7|3,6] delim[7,8] ident[8,9] right-parenthesis[9,10] delim[10,11] delim[11,12] ident[12,13] left-curly-bracket[13,14] ident[14,15] colon[15,16] number[16,17]integer right-curly-bracket[17,18] end=18
```

## parses: tree

```
Stylesheet[0,18]
  rules: QualifiedRule[0,18] block[13,18]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="v"
    prelude[2]: Colon[2,3] value=":"
    prelude[3]: Function[3,10] name="has" name[3,6]
      value[0]: Delim[7,8] value="."
      value[1]: Ident[8,9] value="a"
    prelude[4]: Delim[10,11] value="~"
    prelude[5]: Delim[11,12] value="."
    prelude[6]: Ident[12,13] value="s"
    declarations: Declaration[14,17] name="x" name[14,15] value[16,17]
      value: Number[16,17] value=1 integer value[16,17]
```

## prints {"mode":"beautify"}: code

```
.v:has(.a) ~ .s {
  x: 1;
}

```

## prints {"mode":"minify"}: code

```
.v:has(.a)~.s{x:1}
```

## prints {"mode":"copy"}: code

```
.v:has(.a)~.s{x:1}
```
