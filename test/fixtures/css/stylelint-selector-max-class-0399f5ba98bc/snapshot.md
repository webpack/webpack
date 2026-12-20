## tokenizes: tokens

```
delim[0,1] ident[1,3] delim[3,4] ident[4,6] whitespace[6,7] colon[7,8] function[8,12|8,11] delim[12,13] ident[13,15] delim[15,16] ident[16,18] right-parenthesis[18,19] whitespace[19,20] left-curly-bracket[20,21] right-curly-bracket[21,22] end=22
```

## parses: tree

```
Stylesheet[0,22]
  rules: QualifiedRule[0,22] block[20,22]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,3] value="ab"
    prelude[2]: Delim[3,4] value="."
    prelude[3]: Ident[4,6] value="cd"
    prelude[4]: Whitespace[6,7] value=" "
    prelude[5]: Colon[7,8] value=":"
    prelude[6]: Function[8,19] name="not" name[8,11]
      value[0]: Delim[12,13] value="."
      value[1]: Ident[13,15] value="ef"
      value[2]: Delim[15,16] value="."
      value[3]: Ident[16,18] value="gh"
    prelude[7]: Whitespace[19,20] value=" "
```

## prints {"mode":"beautify"}: code

```
.ab.cd :not(.ef.gh) {
}

```

## prints {"mode":"copy"}: code

```
.ab.cd :not(.ef.gh) {}
```
