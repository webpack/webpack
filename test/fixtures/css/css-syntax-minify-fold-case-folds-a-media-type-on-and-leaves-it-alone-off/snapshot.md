## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] ident[7,13] left-curly-bracket[13,14] ident[14,15] left-curly-bracket[15,16] ident[16,21] colon[21,22] ident[22,25] right-curly-bracket[25,26] right-curly-bracket[26,27] end=27
```

## parses: tree

```
Stylesheet[0,27]
  rules: AtRule[0,27] name="media" name[1,6] block[13,27]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,13] value="SCREEN"
    rules: QualifiedRule[14,26] block[15,26]
      prelude: Ident[14,15] value="a"
      declarations: Declaration[16,25] name="color" name[16,21] value[22,25]
        value: Ident[22,25] value="red"
```

## prints {"mode":"beautify"}: code

```
@media screen {
  a {
    color: red;
  }
}

```

## prints {"mode":"minify"}: code

```
@media screen{a{color:red}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 120"]},"transforms":{"foldCase":false}}: code

```
@media SCREEN{a{color:red}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 120"]},"transforms":{"foldCase":true}}: code

```
@media screen{a{color:red}}
```

## prints {"mode":"copy"}: code

```
@media SCREEN{a{color:red}}
```
