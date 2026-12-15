## tokenizes: tokens

```
colon[0,1] colon[1,2] ident[2,19] whitespace[19,20] left-curly-bracket[20,21] whitespace[21,22] colon[22,23] ident[23,33] whitespace[33,34] left-curly-bracket[34,35] right-curly-bracket[35,36] whitespace[36,37] right-curly-bracket[37,38] end=38
```

## parses: tree

```
Stylesheet[0,38]
  rules: QualifiedRule[0,38] block[20,38]
    prelude[0]: Colon[0,1] value=":"
    prelude[1]: Colon[1,2] value=":"
    prelude[2]: Ident[2,19] value="-webkit-scrollbar"
    prelude[3]: Whitespace[19,20] value=" "
    rules: QualifiedRule[22,36] block[34,36]
      prelude[0]: Colon[22,23] value=":"
      prelude[1]: Ident[23,33] value="horizontal"
      prelude[2]: Whitespace[33,34] value=" "
```

## prints {"mode":"beautify"}: code

```
::-webkit-scrollbar {
  :horizontal {
  }
}

```

## prints {"mode":"copy"}: code

```
::-webkit-scrollbar { :horizontal {} }
```
