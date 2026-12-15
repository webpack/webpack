## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] ident[7,11] whitespace[11,12] ident[12,18] whitespace[18,19] function[19,23|19,22] ident[23,32] colon[32,33] whitespace[33,34] dimension[34,39|34,37|37,39]integer right-parenthesis[39,40] whitespace[40,41] left-curly-bracket[41,42] whitespace[42,43] right-curly-bracket[43,44] end=44
```

## parses: tree

```
Stylesheet[0,44]
  rules: AtRule[0,44] name="media" name[1,6] block[41,44]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,11] value="only"
    prelude[2]: Whitespace[11,12] value=" "
    prelude[3]: Ident[12,18] value="screen"
    prelude[4]: Whitespace[18,19] value=" "
    prelude[5]: Function[19,40] name="and" name[19,22]
      value[0]: Ident[23,32] value="min-width"
      value[1]: Colon[32,33] value=":"
      value[2]: Whitespace[33,34] value=" "
      value[3]: Dimension[34,39] name="px" value=640 integer name[37,39] value[34,37]
    prelude[6]: Whitespace[40,41] value=" "
```

## prints {"mode":"beautify"}: code

```
@media only screen and(min-width: 640px) {
}

```

## prints {"mode":"copy"}: code

```
@media only screen and(min-width: 640px) { }
```
