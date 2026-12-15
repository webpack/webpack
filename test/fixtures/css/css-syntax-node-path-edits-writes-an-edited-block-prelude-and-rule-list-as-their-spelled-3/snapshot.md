## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] left-parenthesis[7,8] ident[8,9] colon[9,10] ident[10,14] right-parenthesis[14,15] left-curly-bracket[15,16] ident[16,17] left-curly-bracket[17,18] ident[18,19] colon[19,20] ident[20,21] right-curly-bracket[21,22] right-curly-bracket[22,23] end=23
```

## parses: tree

```
Stylesheet[0,23]
  rules: AtRule[0,23] name="media" name[1,6] block[15,23]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: SimpleBlock[7,15] value="("
      value[0]: Ident[8,9] value="x"
      value[1]: Colon[9,10] value=":"
      value[2]: Ident[10,14] value="blue"
    rules: QualifiedRule[16,22] block[17,22]
      prelude: Ident[16,17] value="a"
      declarations: Declaration[18,21] name="b" name[18,19] value[20,21]
        value: Ident[20,21] value="c"
```

## prints {"mode":"beautify"}: code

```
@media (x:blue) {
  a {
    b: c;
  }
}

```

## prints {"mode":"minify"}: code

```
@media (x:blue){a{b:c}}
```

## prints {"mode":"copy"}: code

```
@media (x:blue){a{b:c}}
```
