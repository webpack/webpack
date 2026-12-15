## tokenizes: tokens

```
delim[0,1] ident[1,4] colon[4,5] function[5,15|5,14] ident[15,16] right-parenthesis[16,17] whitespace[17,18] left-curly-bracket[18,19] right-curly-bracket[19,20] end=20
```

## parses: tree

```
Stylesheet[0,20]
  rules: QualifiedRule[0,20] block[18,20]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,4] value="foo"
    prelude[2]: Colon[4,5] value=":"
    prelude[3]: Function[5,17] name="nth-child" name[5,14]
      value: Ident[15,16] value="n"
    prelude[4]: Whitespace[17,18] value=" "
```

## prints {"mode":"beautify"}: code

```
.foo:nth-child(n) {
}

```

## prints {"mode":"copy"}: code

```
.foo:nth-child(n) {}
```
