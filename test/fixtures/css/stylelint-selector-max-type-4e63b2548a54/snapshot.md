## tokenizes: tokens

```
delim[0,1] ident[1,4] colon[4,5] function[5,15|5,14] ident[15,18] right-parenthesis[18,19] whitespace[19,20] left-curly-bracket[20,21] right-curly-bracket[21,22] end=22
```

## parses: tree

```
Stylesheet[0,22]
  rules: QualifiedRule[0,22] block[20,22]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,4] value="foo"
    prelude[2]: Colon[4,5] value=":"
    prelude[3]: Function[5,19] name="nth-child" name[5,14]
      value: Ident[15,18] value="odd"
    prelude[4]: Whitespace[19,20] value=" "
```

## prints {"mode":"beautify"}: code

```
.foo:nth-child(odd) {
}

```

## prints {"mode":"copy"}: code

```
.foo:nth-child(odd) {}
```
