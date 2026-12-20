## tokenizes: tokens

```
delim[0,1] ident[1,4] colon[4,5] colon[5,6] ident[6,12] whitespace[12,13] colon[13,14] ident[14,33] whitespace[33,34] ident[34,35] whitespace[35,36] colon[36,37] colon[37,38] ident[38,54] whitespace[54,55] left-curly-bracket[55,56] right-curly-bracket[56,57] end=57
```

## parses: tree

```
Stylesheet[0,57]
  rules: QualifiedRule[0,57] block[55,57]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,4] value="foo"
    prelude[2]: Colon[4,5] value=":"
    prelude[3]: Colon[5,6] value=":"
    prelude[4]: Ident[6,12] value="v-deep"
    prelude[5]: Whitespace[12,13] value=" "
    prelude[6]: Colon[13,14] value=":"
    prelude[7]: Ident[14,33] value="-webkit-full-screen"
    prelude[8]: Whitespace[33,34] value=" "
    prelude[9]: Ident[34,35] value="a"
    prelude[10]: Whitespace[35,36] value=" "
    prelude[11]: Colon[36,37] value=":"
    prelude[12]: Colon[37,38] value=":"
    prelude[13]: Ident[38,54] value="-moz-placeholder"
    prelude[14]: Whitespace[54,55] value=" "
```

## prints {"mode":"beautify"}: code

```
.foo::v-deep :-webkit-full-screen a ::-moz-placeholder {
}

```

## prints {"mode":"copy"}: code

```
.foo::v-deep :-webkit-full-screen a ::-moz-placeholder {}
```
