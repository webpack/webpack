## tokenizes: tokens

```
ident[0,1] left-square-bracket[1,2] ident[2,6] delim[6,7] delim[7,8] string[8,18|9,17] right-square-bracket[18,19] colon[19,20] ident[20,26] whitespace[26,27] left-curly-bracket[27,28] whitespace[28,30] ident[30,33] colon[33,34] whitespace[34,35] number[35,36]integer semicolon[36,37] whitespace[37,38] right-curly-bracket[38,39] end=39
```

## parses: tree

```
Stylesheet[0,39]
  rules: QualifiedRule[0,39] block[27,39]
    prelude[0]: Ident[0,1] value="p"
    prelude[1]: SimpleBlock[1,19] value="["
      value[0]: Ident[2,6] value="href"
      value[1]: Delim[6,7] value="^"
      value[2]: Delim[7,8] value="="
      value[3]: String[8,18] value="https://" value[9,17]
    prelude[2]: Colon[19,20] value=":"
    prelude[3]: Ident[20,26] value="before"
    prelude[4]: Whitespace[26,27] value=" "
    declarations: Declaration[30,36] name="top" name[30,33] value[35,36]
      value: Number[35,36] value=0 integer value[35,36]
```

## prints {"mode":"beautify"}: code

```
p[href^="https://"]:before {
  top: 0;
}

```

## prints {"mode":"minify"}: code

```
p[href^="https://"]:before{top:0}
```

## prints {"mode":"copy"}: code

```
p[href^="https://"]:before {
	top: 0;
}
```
