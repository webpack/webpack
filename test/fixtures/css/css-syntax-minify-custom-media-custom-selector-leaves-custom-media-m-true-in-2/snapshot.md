## tokenizes: tokens

```
at-keyword[0,13|1,13] whitespace[13,14] ident[14,17] whitespace[17,18] ident[18,22] semicolon[22,23] at-keyword[23,29|24,29] whitespace[29,30] ident[30,36] whitespace[36,37] left-parenthesis[37,38] ident[38,41] right-parenthesis[41,42] left-curly-bracket[42,43] ident[43,44] left-curly-bracket[44,45] ident[45,50] colon[50,51] ident[51,54] right-curly-bracket[54,55] right-curly-bracket[55,56] end=56
```

## parses: tree

```
Stylesheet[0,56]
  rules[0]: AtRule[0,22] name="custom-media" name[1,13]
    prelude[0]: Whitespace[13,14] value=" "
    prelude[1]: Ident[14,17] value="--m"
    prelude[2]: Whitespace[17,18] value=" "
    prelude[3]: Ident[18,22] value="true"
  rules[1]: AtRule[23,56] name="media" name[24,29] block[42,56]
    prelude[0]: Whitespace[29,30] value=" "
    prelude[1]: Ident[30,36] value="screen"
    prelude[2]: Whitespace[36,37] value=" "
    prelude[3]: SimpleBlock[37,42] value="("
      value: Ident[38,41] value="--m"
    rules: QualifiedRule[43,55] block[44,55]
      prelude: Ident[43,44] value="a"
      declarations: Declaration[45,54] name="color" name[45,50] value[51,54]
        value: Ident[51,54] value="red"
```

## prints {"mode":"beautify"}: code

```
@custom-media --m true;
@media screen (--m) {
  a {
    color: red;
  }
}

```

## prints {"mode":"minify"}: code

```
@custom-media --m true;@media screen (--m){a{color:red}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 120"]},"transforms":{"customMedia":true}}: code

```
@media screen (--m){a{color:red}}
```

## prints {"mode":"copy"}: code

```
@custom-media --m true;@media screen (--m){a{color:red}}
```
