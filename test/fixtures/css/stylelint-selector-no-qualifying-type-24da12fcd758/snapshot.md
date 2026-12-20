## tokenizes: tokens

```
delim[0,1] ident[1,4] colon[4,5] function[5,9|5,8] ident[9,10] delim[10,11] ident[11,14] right-parenthesis[14,15] whitespace[15,16] left-curly-bracket[16,17] right-curly-bracket[17,18] end=18
```

## parses: tree

```
Stylesheet[0,18]
  rules: QualifiedRule[0,18] block[16,18]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,4] value="foo"
    prelude[2]: Colon[4,5] value=":"
    prelude[3]: Function[5,15] name="has" name[5,8]
      value[0]: Ident[9,10] value="a"
      value[1]: Delim[10,11] value="."
      value[2]: Ident[11,14] value="bar"
    prelude[4]: Whitespace[15,16] value=" "
```

## prints {"mode":"beautify"}: code

```
.foo:has(a.bar) {
}

```

## prints {"mode":"copy"}: code

```
.foo:has(a.bar) {}
```
