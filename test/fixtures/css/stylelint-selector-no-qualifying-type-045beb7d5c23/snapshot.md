## tokenizes: tokens

```
delim[0,1] ident[1,4] colon[4,5] function[5,9|5,8] ident[9,10] delim[10,11] ident[11,14] comma[14,15] whitespace[15,16] ident[16,17] delim[17,18] ident[18,21] right-parenthesis[21,22] whitespace[22,23] left-curly-bracket[23,24] right-curly-bracket[24,25] end=25
```

## parses: tree

```
Stylesheet[0,25]
  rules: QualifiedRule[0,25] block[23,25]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,4] value="foo"
    prelude[2]: Colon[4,5] value=":"
    prelude[3]: Function[5,22] name="has" name[5,8]
      value[0]: Ident[9,10] value="a"
      value[1]: Delim[10,11] value="."
      value[2]: Ident[11,14] value="bar"
      value[3]: Comma[14,15] value=","
      value[4]: Whitespace[15,16] value=" "
      value[5]: Ident[16,17] value="a"
      value[6]: Delim[17,18] value="."
      value[7]: Ident[18,21] value="baz"
    prelude[4]: Whitespace[22,23] value=" "
```

## prints {"mode":"beautify"}: code

```
.foo:has(a.bar, a.baz) {
}

```

## prints {"mode":"copy"}: code

```
.foo:has(a.bar, a.baz) {}
```
