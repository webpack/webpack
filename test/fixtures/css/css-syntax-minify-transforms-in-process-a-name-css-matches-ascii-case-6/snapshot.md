## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] left-parenthesis[7,8] ident[8,19] colon[19,20] string[20,29|21,28] right-parenthesis[29,30] left-curly-bracket[30,31] ident[31,32] left-curly-bracket[32,33] ident[33,34] colon[34,35] ident[35,36] right-curly-bracket[36,37] right-curly-bracket[37,38] end=38
```

## parses: tree

```
Stylesheet[0,38]
  rules: AtRule[0,38] name="media" name[1,6] block[30,38]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: SimpleBlock[7,30] value="("
      value[0]: Ident[8,19] value="font-family"
      value[1]: Colon[19,20] value=":"
      value[2]: String[20,29] value="My Font" value[21,28]
    rules: QualifiedRule[31,37] block[32,37]
      prelude: Ident[31,32] value="a"
      declarations: Declaration[33,36] name="b" name[33,34] value[35,36]
        value: Ident[35,36] value="c"
```

## prints {"mode":"beautify"}: code

```
@media (font-family:"My Font") {
  a {
    b: c;
  }
}

```

## prints {"mode":"minify"}: code

```
@media (font-family:"My Font"){a{b:c}}
```

## prints {"mode":"copy"}: code

```
@media (font-family:"My Font"){a{b:c}}
```
