## tokenizes: tokens

```
at-keyword[0,13|1,13] whitespace[13,14] ident[14,17] whitespace[17,18] ident[18,24] semicolon[24,25] at-keyword[25,31|26,31] whitespace[31,32] ident[32,35] whitespace[35,36] left-parenthesis[36,37] ident[37,40] right-parenthesis[40,41] left-curly-bracket[41,42] ident[42,43] left-curly-bracket[43,44] ident[44,49] colon[49,50] ident[50,53] right-curly-bracket[53,54] right-curly-bracket[54,55] end=55
```

## parses: tree

```
Stylesheet[0,55]
  rules[0]: AtRule[0,24] name="custom-media" name[1,13]
    prelude[0]: Whitespace[13,14] value=" "
    prelude[1]: Ident[14,17] value="--m"
    prelude[2]: Whitespace[17,18] value=" "
    prelude[3]: Ident[18,24] value="screen"
  rules[1]: AtRule[25,55] name="media" name[26,31] block[41,55]
    prelude[0]: Whitespace[31,32] value=" "
    prelude[1]: Ident[32,35] value="not"
    prelude[2]: Whitespace[35,36] value=" "
    prelude[3]: SimpleBlock[36,41] value="("
      value: Ident[37,40] value="--m"
    rules: QualifiedRule[42,54] block[43,54]
      prelude: Ident[42,43] value="a"
      declarations: Declaration[44,53] name="color" name[44,49] value[50,53]
        value: Ident[50,53] value="red"
```

## prints {"mode":"beautify"}: code

```
@custom-media --m screen;
@media not (--m) {
  a {
    color: red;
  }
}

```

## prints {"mode":"minify"}: code

```
@custom-media --m screen;@media not (--m){a{color:red}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 120"]},"transforms":{"customMedia":true}}: code

```
@media not (--m){a{color:red}}
```

## prints {"mode":"copy"}: code

```
@custom-media --m screen;@media not (--m){a{color:red}}
```
