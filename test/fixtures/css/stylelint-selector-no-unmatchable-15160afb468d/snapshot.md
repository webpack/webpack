## tokenizes: tokens

```
delim[0,1] ident[1,4] colon[4,5] ident[5,10] whitespace[10,11] colon[11,12] function[12,15|12,14] ident[15,16] colon[16,17] colon[17,18] ident[18,24] right-parenthesis[24,25] whitespace[25,26] left-curly-bracket[26,27] right-curly-bracket[27,28] end=28
```

## parses: tree

```
Stylesheet[0,28]
  rules: QualifiedRule[0,28] block[26,28]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,4] value="foo"
    prelude[2]: Colon[4,5] value=":"
    prelude[3]: Ident[5,10] value="hover"
    prelude[4]: Whitespace[10,11] value=" "
    prelude[5]: Colon[11,12] value=":"
    prelude[6]: Function[12,25] name="is" name[12,14]
      value[0]: Ident[15,16] value="a"
      value[1]: Colon[16,17] value=":"
      value[2]: Colon[17,18] value=":"
      value[3]: Ident[18,24] value="before"
    prelude[7]: Whitespace[25,26] value=" "
```

## prints {"mode":"beautify"}: code

```
.foo:hover :is(a::before) {
}

```

## prints {"mode":"copy"}: code

```
.foo:hover :is(a::before) {}
```
