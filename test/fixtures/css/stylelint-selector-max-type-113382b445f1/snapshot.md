## tokenizes: tokens

```
delim[0,1] ident[1,4] colon[4,5] function[5,15|5,14] ident[15,19] right-parenthesis[19,20] whitespace[20,21] left-curly-bracket[21,22] right-curly-bracket[22,23] end=23
```

## parses: tree

```
Stylesheet[0,23]
  rules: QualifiedRule[0,23] block[21,23]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,4] value="foo"
    prelude[2]: Colon[4,5] value=":"
    prelude[3]: Function[5,20] name="nth-child" name[5,14]
      value: Ident[15,19] value="even"
    prelude[4]: Whitespace[20,21] value=" "
```

## prints {"mode":"beautify"}: code

```
.foo:nth-child(even) {
}

```

## prints {"mode":"copy"}: code

```
.foo:nth-child(even) {}
```
