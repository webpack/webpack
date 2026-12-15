## tokenizes: tokens

```
delim[0,1] ident[1,4] colon[4,5] function[5,15|5,14] ident[15,17] right-parenthesis[17,18] whitespace[18,19] left-curly-bracket[19,20] right-curly-bracket[20,21] end=21
```

## parses: tree

```
Stylesheet[0,21]
  rules: QualifiedRule[0,21] block[19,21]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,4] value="foo"
    prelude[2]: Colon[4,5] value=":"
    prelude[3]: Function[5,18] name="nth-child" name[5,14]
      value: Ident[15,17] value="-n"
    prelude[4]: Whitespace[18,19] value=" "
```

## prints {"mode":"beautify"}: code

```
.foo:nth-child(-n) {
}

```

## prints {"mode":"copy"}: code

```
.foo:nth-child(-n) {}
```
