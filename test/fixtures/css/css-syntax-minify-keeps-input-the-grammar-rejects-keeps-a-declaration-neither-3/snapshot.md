## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] ident[7,13] left-curly-bracket[13,14] ident[14,15] left-curly-bracket[15,16] delim[16,17] ident[17,21] colon[21,22] number[22,23]integer semicolon[23,24] ident[24,29] colon[29,30] ident[30,33] right-curly-bracket[33,34] right-curly-bracket[34,35] end=35
```

## parses: tree

```
Stylesheet[0,35]
  rules: AtRule[0,35] name="media" name[1,6] block[13,35]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,13] value="screen"
    rules: QualifiedRule[14,34] block[15,34]
      prelude: Ident[14,15] value="a"
      declarations: Declaration[24,33] name="color" name[24,29] value[30,33]
        value: Ident[30,33] value="red"
```

## parses: errors

```
warning[23,24]:missing-qualified-rule-block
```

## prints {"mode":"beautify"}: code

```
@media screen {
  a {
    *zoom: 1;
    color: red;
  }
}

```

## prints {"mode":"minify"}: code

```
@media screen{a{*zoom:1;color:red}}
```

## prints {"mode":"copy"}: code

```
@media screen{a{*zoom:1;color:red}}
```
