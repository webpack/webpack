## tokenizes: tokens

```
at-keyword[0,13|1,13] whitespace[13,14] ident[14,17] whitespace[17,18] left-parenthesis[18,19] ident[19,22] delim[22,23] ident[23,24] right-parenthesis[24,25] semicolon[25,26] at-keyword[26,39|27,39] whitespace[39,40] ident[40,43] delim[43,44] ident[44,45] whitespace[45,46] left-parenthesis[46,47] ident[47,56] colon[56,57] dimension[57,60|57,58|58,60]integer right-parenthesis[60,61] semicolon[61,62] at-keyword[62,68|63,68] whitespace[68,69] left-parenthesis[69,70] ident[70,73] right-parenthesis[73,74] left-curly-bracket[74,75] delim[75,76] ident[76,77] left-curly-bracket[77,78] ident[78,83] colon[83,84] ident[84,87] right-curly-bracket[87,88] right-curly-bracket[88,89] end=89
```

## parses: tree

```
Stylesheet[0,89]
  rules[0]: AtRule[0,25] name="custom-media" name[1,13]
    prelude[0]: Whitespace[13,14] value=" "
    prelude[1]: Ident[14,17] value="--a"
    prelude[2]: Whitespace[17,18] value=" "
    prelude[3]: SimpleBlock[18,25] value="("
      value: Ident[19,24] value="--b�c"
  rules[1]: AtRule[26,61] name="custom-media" name[27,39]
    prelude[0]: Whitespace[39,40] value=" "
    prelude[1]: Ident[40,45] value="--b�c"
    prelude[2]: Whitespace[45,46] value=" "
    prelude[3]: SimpleBlock[46,61] value="("
      value[0]: Ident[47,56] value="min-width"
      value[1]: Colon[56,57] value=":"
      value[2]: Dimension[57,60] name="px" value=1 integer name[58,60] value[57,58]
  rules[2]: AtRule[62,89] name="media" name[63,68] block[74,89]
    prelude[0]: Whitespace[68,69] value=" "
    prelude[1]: SimpleBlock[69,74] value="("
      value: Ident[70,73] value="--a"
    rules: QualifiedRule[75,88] block[77,88]
      prelude[0]: Delim[75,76] value="."
      prelude[1]: Ident[76,77] value="x"
      declarations: Declaration[78,87] name="color" name[78,83] value[84,87]
        value: Ident[84,87] value="red"
```

## prints {"mode":"beautify"}: code

```
@custom-media --a (--b�c);
@custom-media --b�c (min-width: 1px);
@media (--a) {
  .x {
    color: red;
  }
}

```

## prints {"mode":"minify"}: code

```
@custom-media --a (--b�c);@custom-media --b�c (width>=1px);@media (--a){.x{color:red}}
```

## prints {"mode":"minify","transforms":{"customMedia":true}}: code

```
@custom-media --a (width>=1px);@custom-media --b�c (width>=1px);@media (width>=1px){.x{color:red}}
```

## prints {"mode":"copy"}: code

```
"@custom-media --a (--b\u0000c);@custom-media --b\u0000c (min-width:1px);@media (--a){.x{color:red}}"
```
