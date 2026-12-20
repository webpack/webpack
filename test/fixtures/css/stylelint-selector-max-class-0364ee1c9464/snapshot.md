## tokenizes: tokens

```
delim[0,1] ident[1,3] delim[3,4] ident[4,6] delim[6,7] ident[7,9] whitespace[9,10] colon[10,11] function[11,15|11,14] delim[15,16] ident[16,18] right-parenthesis[18,19] whitespace[19,20] left-curly-bracket[20,21] right-curly-bracket[21,22] end=22
```

## parses: tree

```
Stylesheet[0,22]
  rules: QualifiedRule[0,22] block[20,22]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,3] value="ab"
    prelude[2]: Delim[3,4] value="."
    prelude[3]: Ident[4,6] value="cd"
    prelude[4]: Delim[6,7] value="."
    prelude[5]: Ident[7,9] value="ef"
    prelude[6]: Whitespace[9,10] value=" "
    prelude[7]: Colon[10,11] value=":"
    prelude[8]: Function[11,19] name="not" name[11,14]
      value[0]: Delim[15,16] value="."
      value[1]: Ident[16,18] value="gh"
    prelude[9]: Whitespace[19,20] value=" "
```

## prints {"mode":"beautify"}: code

```
.ab.cd.ef :not(.gh) {
}

```

## prints {"mode":"copy"}: code

```
.ab.cd.ef :not(.gh) {}
```
