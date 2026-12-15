## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] left-parenthesis[7,8] ident[8,11] right-parenthesis[11,12] left-curly-bracket[12,13] ident[13,14] left-curly-bracket[14,15] ident[15,20] colon[20,21] ident[21,24] right-curly-bracket[24,25] right-curly-bracket[25,26] at-keyword[26,39|27,39] whitespace[39,40] ident[40,43] whitespace[43,44] left-parenthesis[44,45] ident[45,46] colon[46,47] number[47,48]integer right-parenthesis[48,49] end=49
```

## parses: tree

```
Stylesheet[0,49]
  rules[0]: AtRule[0,26] name="media" name[1,6] block[12,26]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: SimpleBlock[7,12] value="("
      value: Ident[8,11] value="--m"
    rules: QualifiedRule[13,25] block[14,25]
      prelude: Ident[13,14] value="a"
      declarations: Declaration[15,24] name="color" name[15,20] value[21,24]
        value: Ident[21,24] value="red"
  rules[1]: AtRule[26,49] name="custom-media" name[27,39]
    prelude[0]: Whitespace[39,40] value=" "
    prelude[1]: Ident[40,43] value="--m"
    prelude[2]: Whitespace[43,44] value=" "
    prelude[3]: SimpleBlock[44,49] value="("
      value[0]: Ident[45,46] value="a"
      value[1]: Colon[46,47] value=":"
      value[2]: Number[47,48] value=1 integer value[47,48]
```

## prints {"mode":"beautify"}: code

```
@media (--m) {
  a {
    color: red;
  }
}
@custom-media --m (a:1);

```

## prints {"mode":"minify"}: code

```
@media (--m){a{color:red}}@custom-media --m (a:1);
```

## prints {"mode":"minify","environment":{"browsers":["chrome 120"]},"transforms":{"customMedia":true}}: code

```
@media (a:1){a{color:red}}
```

## prints {"mode":"copy"}: code

```
@media (--m){a{color:red}}@custom-media --m (a:1)
```
