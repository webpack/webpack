## tokenizes: tokens

```
at-keyword[0,13|1,13] whitespace[13,14] ident[14,17] whitespace[17,18] ident[18,22] semicolon[22,23] at-keyword[23,29|24,29] whitespace[29,30] ident[30,36] whitespace[36,37] ident[37,40] whitespace[40,41] left-parenthesis[41,42] ident[42,45] right-parenthesis[45,46] left-curly-bracket[46,47] ident[47,48] left-curly-bracket[48,49] ident[49,54] colon[54,55] ident[55,58] right-curly-bracket[58,59] right-curly-bracket[59,60] end=60
```

## parses: tree

```
Stylesheet[0,60]
  rules[0]: AtRule[0,22] name="custom-media" name[1,13]
    prelude[0]: Whitespace[13,14] value=" "
    prelude[1]: Ident[14,17] value="--m"
    prelude[2]: Whitespace[17,18] value=" "
    prelude[3]: Ident[18,22] value="true"
  rules[1]: AtRule[23,60] name="media" name[24,29] block[46,60]
    prelude[0]: Whitespace[29,30] value=" "
    prelude[1]: Ident[30,36] value="screen"
    prelude[2]: Whitespace[36,37] value=" "
    prelude[3]: Ident[37,40] value="and"
    prelude[4]: Whitespace[40,41] value=" "
    prelude[5]: SimpleBlock[41,46] value="("
      value: Ident[42,45] value="--m"
    rules: QualifiedRule[47,59] block[48,59]
      prelude: Ident[47,48] value="a"
      declarations: Declaration[49,58] name="color" name[49,54] value[55,58]
        value: Ident[55,58] value="red"
```

## prints {"mode":"beautify"}: code

```
@custom-media --m true;
@media screen and (--m) {
  a {
    color: red;
  }
}

```

## prints {"mode":"minify"}: code

```
@custom-media --m true;@media screen and (--m){a{color:red}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 120"]},"transforms":{"customMedia":true}}: code

```
@media screen{a{color:red}}
```

## prints {"mode":"copy"}: code

```
@custom-media --m true;@media screen and (--m){a{color:red}}
```
