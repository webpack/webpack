## tokenizes: tokens

```
at-keyword[0,13|1,13] whitespace[13,14] ident[14,17] whitespace[17,18] ident[18,22] semicolon[22,23] at-keyword[23,29|24,29] whitespace[29,30] left-parenthesis[30,31] ident[31,34] right-parenthesis[34,35] left-curly-bracket[35,36] ident[36,37] left-curly-bracket[37,38] ident[38,43] colon[43,44] ident[44,47] right-curly-bracket[47,48] right-curly-bracket[48,49] end=49
```

## parses: tree

```
Stylesheet[0,49]
  rules[0]: AtRule[0,22] name="custom-media" name[1,13]
    prelude[0]: Whitespace[13,14] value=" "
    prelude[1]: Ident[14,17] value="--m"
    prelude[2]: Whitespace[17,18] value=" "
    prelude[3]: Ident[18,22] value="true"
  rules[1]: AtRule[23,49] name="media" name[24,29] block[35,49]
    prelude[0]: Whitespace[29,30] value=" "
    prelude[1]: SimpleBlock[30,35] value="("
      value: Ident[31,34] value="--m"
    rules: QualifiedRule[36,48] block[37,48]
      prelude: Ident[36,37] value="a"
      declarations: Declaration[38,47] name="color" name[38,43] value[44,47]
        value: Ident[44,47] value="red"
```

## prints {"mode":"beautify"}: code

```
@custom-media --m true;
@media (--m) {
  a {
    color: red;
  }
}

```

## prints {"mode":"minify"}: code

```
@custom-media --m true;@media (--m){a{color:red}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 120"]},"transforms":{"customMedia":true}}: code

```
@media all{a{color:red}}
```

## prints {"mode":"copy"}: code

```
@custom-media --m true;@media (--m){a{color:red}}
```
