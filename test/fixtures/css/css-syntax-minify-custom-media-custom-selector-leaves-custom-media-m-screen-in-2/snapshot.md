## tokenizes: tokens

```
at-keyword[0,13|1,13] whitespace[13,14] ident[14,17] whitespace[17,18] ident[18,24] semicolon[24,25] at-keyword[25,31|26,31] whitespace[31,32] left-parenthesis[32,33] left-parenthesis[33,34] ident[34,40] right-parenthesis[40,41] whitespace[41,42] ident[42,45] whitespace[45,46] left-parenthesis[46,47] ident[47,52] right-parenthesis[52,53] right-parenthesis[53,54] left-curly-bracket[54,55] ident[55,56] left-curly-bracket[56,57] ident[57,62] colon[62,63] ident[63,66] right-curly-bracket[66,67] right-curly-bracket[67,68] end=68
```

## parses: tree

```
Stylesheet[0,68]
  rules[0]: AtRule[0,24] name="custom-media" name[1,13]
    prelude[0]: Whitespace[13,14] value=" "
    prelude[1]: Ident[14,17] value="--m"
    prelude[2]: Whitespace[17,18] value=" "
    prelude[3]: Ident[18,24] value="screen"
  rules[1]: AtRule[25,68] name="media" name[26,31] block[54,68]
    prelude[0]: Whitespace[31,32] value=" "
    prelude[1]: SimpleBlock[32,54] value="("
      value[0]: SimpleBlock[33,41] value="("
        value: Ident[34,40] value="--nope"
      value[1]: Whitespace[41,42] value=" "
      value[2]: Ident[42,45] value="and"
      value[3]: Whitespace[45,46] value=" "
      value[4]: SimpleBlock[46,53] value="("
        value: Ident[47,52] value="hover"
    rules: QualifiedRule[55,67] block[56,67]
      prelude: Ident[55,56] value="a"
      declarations: Declaration[57,66] name="color" name[57,62] value[63,66]
        value: Ident[63,66] value="red"
```

## prints {"mode":"beautify"}: code

```
@custom-media --m screen;
@media ((--nope) and (hover)) {
  a {
    color: red;
  }
}

```

## prints {"mode":"minify"}: code

```
@custom-media --m screen;@media ((--nope) and (hover)){a{color:red}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 120"]},"transforms":{"customMedia":true}}: code

```
@media ((--nope) and (hover)){a{color:red}}
```

## prints {"mode":"copy"}: code

```
@custom-media --m screen;@media ((--nope) and (hover)){a{color:red}}
```
