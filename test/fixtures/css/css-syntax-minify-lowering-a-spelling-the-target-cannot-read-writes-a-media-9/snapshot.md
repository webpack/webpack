## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] left-parenthesis[7,8] ident[8,17] colon[17,18] dimension[18,23|18,21|21,23]integer right-parenthesis[23,24] left-curly-bracket[24,25] ident[25,26] left-curly-bracket[26,27] ident[27,32] colon[32,33] ident[33,36] right-curly-bracket[36,37] right-curly-bracket[37,38] end=38
```

## parses: tree

```
Stylesheet[0,38]
  rules: AtRule[0,38] name="media" name[1,6] block[24,38]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: SimpleBlock[7,24] value="("
      value[0]: Ident[8,17] value="min-width"
      value[1]: Colon[17,18] value=":"
      value[2]: Dimension[18,23] name="px" value=480 integer name[21,23] value[18,21]
    rules: QualifiedRule[25,37] block[26,37]
      prelude: Ident[25,26] value="a"
      declarations: Declaration[27,36] name="color" name[27,32] value[33,36]
        value: Ident[33,36] value="red"
```

## prints {"mode":"beautify"}: code

```
@media (min-width: 480px) {
  a {
    color: red;
  }
}

```

## prints {"mode":"minify"}: code

```
@media (width>=480px){a{color:red}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130"]}}: code

```
@media (width>=480px){a{color:red}}
```

## prints {"mode":"copy"}: code

```
@media (min-width:480px){a{color:red}}
```
