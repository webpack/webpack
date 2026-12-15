## tokenizes: tokens

```
ident[0,3] whitespace[3,4] ident[4,7] colon[7,8] function[8,12|8,11] ident[12,15] right-parenthesis[15,16] whitespace[16,17] left-curly-bracket[17,18] right-curly-bracket[18,19] end=19
```

## parses: tree

```
Stylesheet[0,19]
  rules: QualifiedRule[0,19] block[17,19]
    prelude[0]: Ident[0,3] value="foo"
    prelude[1]: Whitespace[3,4] value=" "
    prelude[2]: Ident[4,7] value="bar"
    prelude[3]: Colon[7,8] value=":"
    prelude[4]: Function[8,16] name="not" name[8,11]
      value: Ident[12,15] value="baz"
    prelude[5]: Whitespace[16,17] value=" "
```

## prints {"mode":"beautify"}: code

```
foo bar:not(baz) {
}

```

## prints {"mode":"copy"}: code

```
foo bar:not(baz) {}
```
