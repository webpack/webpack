## tokenizes: tokens

```
at-keyword[0,13|1,13] whitespace[13,14] ident[14,17] whitespace[17,18] ident[18,22] semicolon[22,23] at-keyword[23,29|24,29] whitespace[29,30] left-parenthesis[30,31] ident[31,34] right-parenthesis[34,35] whitespace[35,36] ident[36,39] left-curly-bracket[39,40] ident[40,41] left-curly-bracket[41,42] ident[42,47] colon[47,48] ident[48,51] right-curly-bracket[51,52] right-curly-bracket[52,53] end=53
```

## parses: tree

```
Stylesheet[0,53]
  rules[0]: AtRule[0,22] name="custom-media" name[1,13]
    prelude[0]: Whitespace[13,14] value=" "
    prelude[1]: Ident[14,17] value="--m"
    prelude[2]: Whitespace[17,18] value=" "
    prelude[3]: Ident[18,22] value="true"
  rules[1]: AtRule[23,53] name="media" name[24,29] block[39,53]
    prelude[0]: Whitespace[29,30] value=" "
    prelude[1]: SimpleBlock[30,35] value="("
      value: Ident[31,34] value="--m"
    prelude[2]: Whitespace[35,36] value=" "
    prelude[3]: Ident[36,39] value="and"
    rules: QualifiedRule[40,52] block[41,52]
      prelude: Ident[40,41] value="a"
      declarations: Declaration[42,51] name="color" name[42,47] value[48,51]
        value: Ident[48,51] value="red"
```

## prints {"mode":"beautify"}: code

```
@custom-media --m true;
@media (--m) and {
  a {
    color: red;
  }
}

```

## prints {"mode":"minify"}: code

```
@custom-media --m true;@media (--m) and{a{color:red}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 120"]},"transforms":{"customMedia":true}}: code

```
@media (--m) and{a{color:red}}
```

## prints {"mode":"copy"}: code

```
@custom-media --m true;@media (--m) and{a{color:red}}
```
