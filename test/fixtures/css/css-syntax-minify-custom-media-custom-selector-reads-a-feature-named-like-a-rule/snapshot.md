## tokenizes: tokens

```
at-keyword[0,13|1,13] whitespace[13,14] ident[14,19] whitespace[19,20] left-parenthesis[20,21] ident[21,26] colon[26,27] whitespace[27,28] dimension[28,31|28,29|29,31]integer right-parenthesis[31,32] semicolon[32,33] at-keyword[33,46|34,46] whitespace[46,47] ident[47,52] whitespace[52,53] left-parenthesis[53,54] ident[54,59] right-parenthesis[59,60] semicolon[60,61] at-keyword[61,67|62,67] whitespace[67,68] left-parenthesis[68,69] ident[69,74] right-parenthesis[74,75] left-curly-bracket[75,76] ident[76,77] left-curly-bracket[77,78] ident[78,83] colon[83,84] ident[84,87] right-curly-bracket[87,88] right-curly-bracket[88,89] end=89
```

## parses: tree

```
Stylesheet[0,89]
  rules[0]: AtRule[0,32] name="custom-media" name[1,13]
    prelude[0]: Whitespace[13,14] value=" "
    prelude[1]: Ident[14,19] value="--foo"
    prelude[2]: Whitespace[19,20] value=" "
    prelude[3]: SimpleBlock[20,32] value="("
      value[0]: Ident[21,26] value="--bar"
      value[1]: Colon[26,27] value=":"
      value[2]: Whitespace[27,28] value=" "
      value[3]: Dimension[28,31] name="px" value=1 integer name[29,31] value[28,29]
  rules[1]: AtRule[33,60] name="custom-media" name[34,46]
    prelude[0]: Whitespace[46,47] value=" "
    prelude[1]: Ident[47,52] value="--bar"
    prelude[2]: Whitespace[52,53] value=" "
    prelude[3]: SimpleBlock[53,60] value="("
      value: Ident[54,59] value="--foo"
  rules[2]: AtRule[61,89] name="media" name[62,67] block[75,89]
    prelude[0]: Whitespace[67,68] value=" "
    prelude[1]: SimpleBlock[68,75] value="("
      value: Ident[69,74] value="--bar"
    rules: QualifiedRule[76,88] block[77,88]
      prelude: Ident[76,77] value="a"
      declarations: Declaration[78,87] name="color" name[78,83] value[84,87]
        value: Ident[84,87] value="red"
```

## prints {"mode":"beautify"}: code

```
@custom-media --foo (--bar: 1px);
@custom-media --bar (--foo);
@media (--bar) {
  a {
    color: red;
  }
}

```

## prints {"mode":"minify"}: code

```
@custom-media --foo (--bar:1px);@custom-media --bar (--foo);@media (--bar){a{color:red}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 120"]},"transforms":{"customMedia":true}}: code

```
@media (--bar:1px){a{color:red}}
```

## prints {"mode":"copy"}: code

```
@custom-media --foo (--bar: 1px);@custom-media --bar (--foo);@media (--bar){a{color:red}}
```
