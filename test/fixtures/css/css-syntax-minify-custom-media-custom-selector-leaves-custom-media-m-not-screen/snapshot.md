## tokenizes: tokens

```
at-keyword[0,13|1,13] whitespace[13,14] ident[14,17] whitespace[17,18] ident[18,21] whitespace[21,22] ident[22,28] semicolon[28,29] at-keyword[29,35|30,35] whitespace[35,36] left-parenthesis[36,37] ident[37,40] right-parenthesis[40,41] whitespace[41,42] ident[42,45] whitespace[45,46] left-parenthesis[46,47] ident[47,52] right-parenthesis[52,53] left-curly-bracket[53,54] ident[54,55] left-curly-bracket[55,56] ident[56,61] colon[61,62] ident[62,65] right-curly-bracket[65,66] right-curly-bracket[66,67] end=67
```

## parses: tree

```
Stylesheet[0,67]
  rules[0]: AtRule[0,28] name="custom-media" name[1,13]
    prelude[0]: Whitespace[13,14] value=" "
    prelude[1]: Ident[14,17] value="--m"
    prelude[2]: Whitespace[17,18] value=" "
    prelude[3]: Ident[18,21] value="not"
    prelude[4]: Whitespace[21,22] value=" "
    prelude[5]: Ident[22,28] value="screen"
  rules[1]: AtRule[29,67] name="media" name[30,35] block[53,67]
    prelude[0]: Whitespace[35,36] value=" "
    prelude[1]: SimpleBlock[36,41] value="("
      value: Ident[37,40] value="--m"
    prelude[2]: Whitespace[41,42] value=" "
    prelude[3]: Ident[42,45] value="and"
    prelude[4]: Whitespace[45,46] value=" "
    prelude[5]: SimpleBlock[46,53] value="("
      value: Ident[47,52] value="hover"
    rules: QualifiedRule[54,66] block[55,66]
      prelude: Ident[54,55] value="a"
      declarations: Declaration[56,65] name="color" name[56,61] value[62,65]
        value: Ident[62,65] value="red"
```

## prints {"mode":"beautify"}: code

```
@custom-media --m not screen;
@media (--m) and (hover) {
  a {
    color: red;
  }
}

```

## prints {"mode":"minify"}: code

```
@custom-media --m not screen;@media (--m) and (hover){a{color:red}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 120"]},"transforms":{"customMedia":true}}: code

```
@media (--m) and (hover){a{color:red}}
```

## prints {"mode":"copy"}: code

```
@custom-media --m not screen;@media (--m) and (hover){a{color:red}}
```
