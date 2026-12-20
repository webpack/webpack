## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] ident[7,13] left-curly-bracket[13,14] colon[14,15] colon[15,16] ident[16,27] left-curly-bracket[27,28] ident[28,33] colon[33,34] ident[34,37] right-curly-bracket[37,38] right-curly-bracket[38,39] end=39
```

## parses: tree

```
Stylesheet[0,39]
  rules: AtRule[0,39] name="media" name[1,6] block[13,39]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,13] value="screen"
    rules: QualifiedRule[14,38] block[27,38]
      prelude[0]: Colon[14,15] value=":"
      prelude[1]: Colon[15,16] value=":"
      prelude[2]: Ident[16,27] value="placeholder"
      declarations: Declaration[28,37] name="color" name[28,33] value[34,37]
        value: Ident[34,37] value="red"
```

## prints {"mode":"beautify"}: code

```
@media screen {
  ::placeholder {
    color: red;
  }
}

```

## prints {"mode":"minify"}: code

```
@media screen{::placeholder{color:red}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 40"]}}: code

```
@media screen{::-webkit-input-placeholder{color:red}::placeholder{color:red}}
```

## prints {"mode":"copy"}: code

```
@media screen{::placeholder{color:red}}
```
