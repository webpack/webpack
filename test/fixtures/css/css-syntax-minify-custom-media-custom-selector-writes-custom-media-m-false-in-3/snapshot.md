## tokenizes: tokens

```
at-keyword[0,13|1,13] whitespace[13,14] ident[14,17] whitespace[17,18] ident[18,23] semicolon[23,24] at-keyword[24,30|25,30] whitespace[30,31] left-parenthesis[31,32] ident[32,35] right-parenthesis[35,36] left-curly-bracket[36,37] ident[37,38] left-curly-bracket[38,39] ident[39,44] colon[44,45] ident[45,48] right-curly-bracket[48,49] right-curly-bracket[49,50] end=50
```

## parses: tree

```
Stylesheet[0,50]
  rules[0]: AtRule[0,23] name="custom-media" name[1,13]
    prelude[0]: Whitespace[13,14] value=" "
    prelude[1]: Ident[14,17] value="--m"
    prelude[2]: Whitespace[17,18] value=" "
    prelude[3]: Ident[18,23] value="false"
  rules[1]: AtRule[24,50] name="media" name[25,30] block[36,50]
    prelude[0]: Whitespace[30,31] value=" "
    prelude[1]: SimpleBlock[31,36] value="("
      value: Ident[32,35] value="--m"
    rules: QualifiedRule[37,49] block[38,49]
      prelude: Ident[37,38] value="a"
      declarations: Declaration[39,48] name="color" name[39,44] value[45,48]
        value: Ident[45,48] value="red"
```

## prints {"mode":"beautify"}: code

```
@custom-media --m false;
@media (--m) {
  a {
    color: red;
  }
}

```

## prints {"mode":"minify"}: code

```
@custom-media --m false;@media (--m){a{color:red}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 120"]},"transforms":{"customMedia":true}}: code

```
@media not all{a{color:red}}
```

## prints {"mode":"copy"}: code

```
@custom-media --m false;@media (--m){a{color:red}}
```
