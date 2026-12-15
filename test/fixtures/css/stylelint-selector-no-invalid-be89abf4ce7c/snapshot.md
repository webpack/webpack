## tokenizes: tokens

```
delim[0,1] ident[1,4] colon[4,5] function[5,9|5,8] colon[9,10] colon[10,11] ident[11,17] right-parenthesis[17,18] whitespace[18,19] left-curly-bracket[19,20] right-curly-bracket[20,21] end=21
```

## parses: tree

```
Stylesheet[0,21]
  rules: QualifiedRule[0,21] block[19,21]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,4] value="foo"
    prelude[2]: Colon[4,5] value=":"
    prelude[3]: Function[5,18] name="has" name[5,8]
      value[0]: Colon[9,10] value=":"
      value[1]: Colon[10,11] value=":"
      value[2]: Ident[11,17] value="before"
    prelude[4]: Whitespace[18,19] value=" "
```

## prints {"mode":"beautify"}: code

```
.foo:has(::before) {
}

```

## prints {"mode":"copy"}: code

```
.foo:has(::before) {}
```
