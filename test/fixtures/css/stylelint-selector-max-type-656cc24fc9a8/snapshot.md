## tokenizes: tokens

```
ident[0,3] whitespace[3,4] ident[4,7] whitespace[7,8] ident[8,11] colon[11,12] function[12,16|12,15] ident[16,20] right-parenthesis[20,21] whitespace[21,22] left-curly-bracket[22,23] right-curly-bracket[23,24] end=24
```

## parses: tree

```
Stylesheet[0,24]
  rules: QualifiedRule[0,24] block[22,24]
    prelude[0]: Ident[0,3] value="foo"
    prelude[1]: Whitespace[3,4] value=" "
    prelude[2]: Ident[4,7] value="bar"
    prelude[3]: Whitespace[7,8] value=" "
    prelude[4]: Ident[8,11] value="baz"
    prelude[5]: Colon[11,12] value=":"
    prelude[6]: Function[12,21] name="not" name[12,15]
      value: Ident[16,20] value="quux"
    prelude[7]: Whitespace[21,22] value=" "
```

## prints {"mode":"beautify"}: code

```
foo bar baz:not(quux) {
}

```

## prints {"mode":"copy"}: code

```
foo bar baz:not(quux) {}
```
