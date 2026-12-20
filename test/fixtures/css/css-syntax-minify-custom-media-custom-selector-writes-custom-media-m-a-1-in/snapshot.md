## tokenizes: tokens

```
at-keyword[0,13|1,13] whitespace[13,14] ident[14,17] whitespace[17,18] left-parenthesis[18,19] ident[19,20] colon[20,21] number[21,22]integer right-parenthesis[22,23] comma[23,24] semicolon[24,25] at-keyword[25,31|26,31] whitespace[31,32] left-parenthesis[32,33] ident[33,36] right-parenthesis[36,37] left-curly-bracket[37,38] ident[38,39] left-curly-bracket[39,40] ident[40,45] colon[45,46] ident[46,49] right-curly-bracket[49,50] right-curly-bracket[50,51] end=51
```

## parses: tree

```
Stylesheet[0,51]
  rules[0]: AtRule[0,24] name="custom-media" name[1,13]
    prelude[0]: Whitespace[13,14] value=" "
    prelude[1]: Ident[14,17] value="--m"
    prelude[2]: Whitespace[17,18] value=" "
    prelude[3]: SimpleBlock[18,23] value="("
      value[0]: Ident[19,20] value="a"
      value[1]: Colon[20,21] value=":"
      value[2]: Number[21,22] value=1 integer value[21,22]
    prelude[4]: Comma[23,24] value=","
  rules[1]: AtRule[25,51] name="media" name[26,31] block[37,51]
    prelude[0]: Whitespace[31,32] value=" "
    prelude[1]: SimpleBlock[32,37] value="("
      value: Ident[33,36] value="--m"
    rules: QualifiedRule[38,50] block[39,50]
      prelude: Ident[38,39] value="a"
      declarations: Declaration[40,49] name="color" name[40,45] value[46,49]
        value: Ident[46,49] value="red"
```

## prints {"mode":"beautify"}: code

```
@custom-media --m (a:1),;
@media (--m) {
  a {
    color: red;
  }
}

```

## prints {"mode":"minify"}: code

```
@custom-media --m (a:1),;@media (--m){a{color:red}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 120"]},"transforms":{"customMedia":true}}: code

```
@media (a:1),{a{color:red}}
```

## prints {"mode":"copy"}: code

```
@custom-media --m (a:1),;@media (--m){a{color:red}}
```
