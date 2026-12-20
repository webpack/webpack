## tokenizes: tokens

```
at-keyword[0,13|1,13] whitespace[13,14] ident[14,17] semicolon[17,18] at-keyword[18,24|19,24] whitespace[24,25] left-parenthesis[25,26] ident[26,29] right-parenthesis[29,30] left-curly-bracket[30,31] ident[31,32] left-curly-bracket[32,33] ident[33,38] colon[38,39] ident[39,42] right-curly-bracket[42,43] right-curly-bracket[43,44] end=44
```

## parses: tree

```
Stylesheet[0,44]
  rules[0]: AtRule[0,17] name="custom-media" name[1,13]
    prelude[0]: Whitespace[13,14] value=" "
    prelude[1]: Ident[14,17] value="--m"
  rules[1]: AtRule[18,44] name="media" name[19,24] block[30,44]
    prelude[0]: Whitespace[24,25] value=" "
    prelude[1]: SimpleBlock[25,30] value="("
      value: Ident[26,29] value="--m"
    rules: QualifiedRule[31,43] block[32,43]
      prelude: Ident[31,32] value="a"
      declarations: Declaration[33,42] name="color" name[33,38] value[39,42]
        value: Ident[39,42] value="red"
```

## prints {"mode":"beautify"}: code

```
@custom-media --m;
@media (--m) {
  a {
    color: red;
  }
}

```

## prints {"mode":"minify"}: code

```
@custom-media --m;@media (--m){a{color:red}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 120"]},"transforms":{"customMedia":true}}: code

```
@custom-media --m;@media (--m){a{color:red}}
```

## prints {"mode":"copy"}: code

```
@custom-media --m;@media (--m){a{color:red}}
```
