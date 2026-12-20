## tokenizes: tokens

```
delim[0,1] ident[1,6] whitespace[6,7] delim[7,8] ident[8,14] whitespace[14,15] delim[15,16] ident[16,22] whitespace[22,23] delim[23,24] ident[24,30] whitespace[30,31] left-curly-bracket[31,32] ident[32,33] delim[33,34] ident[34,38] whitespace[38,39] delim[39,40] whitespace[40,41] left-curly-bracket[41,42] right-curly-bracket[42,43] right-curly-bracket[43,44] end=44
```

## parses: tree

```
Stylesheet[0,44]
  rules: QualifiedRule[0,44] block[31,44]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,6] value="thing"
    prelude[2]: Whitespace[6,7] value=" "
    prelude[3]: Delim[7,8] value="."
    prelude[4]: Ident[8,14] value="thing2"
    prelude[5]: Whitespace[14,15] value=" "
    prelude[6]: Delim[15,16] value="."
    prelude[7]: Ident[16,22] value="thing3"
    prelude[8]: Whitespace[22,23] value=" "
    prelude[9]: Delim[23,24] value="."
    prelude[10]: Ident[24,30] value="thing4"
    prelude[11]: Whitespace[30,31] value=" "
    rules: QualifiedRule[32,43] block[41,43]
      prelude[0]: Ident[32,33] value="a"
      prelude[1]: Delim[33,34] value="."
      prelude[2]: Ident[34,38] value="here"
      prelude[3]: Whitespace[38,39] value=" "
      prelude[4]: Delim[39,40] value="&"
      prelude[5]: Whitespace[40,41] value=" "
```

## prints {"mode":"beautify"}: code

```
.thing .thing2 .thing3 .thing4 {
  a.here & {
  }
}

```

## prints {"mode":"copy"}: code

```
.thing .thing2 .thing3 .thing4 {a.here & {}}
```
