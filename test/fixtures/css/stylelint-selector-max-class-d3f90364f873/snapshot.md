## tokenizes: tokens

```
colon[0,1] function[1,5|1,4] delim[5,6] ident[6,8] delim[8,9] ident[9,11] delim[11,12] ident[12,14] right-parenthesis[14,15] whitespace[15,16] left-curly-bracket[16,17] right-curly-bracket[17,18] end=18
```

## parses: tree

```
Stylesheet[0,18]
  rules: QualifiedRule[0,18] block[16,18]
    prelude[0]: Colon[0,1] value=":"
    prelude[1]: Function[1,15] name="not" name[1,4]
      value[0]: Delim[5,6] value="."
      value[1]: Ident[6,8] value="ab"
      value[2]: Delim[8,9] value="."
      value[3]: Ident[9,11] value="cd"
      value[4]: Delim[11,12] value="."
      value[5]: Ident[12,14] value="ef"
    prelude[2]: Whitespace[15,16] value=" "
```

## prints {"mode":"beautify"}: code

```
:not(.ab.cd.ef) {
}

```

## prints {"mode":"copy"}: code

```
:not(.ab.cd.ef) {}
```
