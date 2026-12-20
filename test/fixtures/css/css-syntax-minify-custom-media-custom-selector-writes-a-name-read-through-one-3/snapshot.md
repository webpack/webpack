## tokenizes: tokens

```
at-keyword[0,13|1,13] whitespace[13,14] ident[14,17] whitespace[17,18] left-parenthesis[18,19] ident[19,22] right-parenthesis[22,23] semicolon[23,24] at-keyword[24,37|25,37] whitespace[37,38] ident[38,41] whitespace[41,42] left-parenthesis[42,43] ident[43,44] colon[44,45] number[45,46]integer right-parenthesis[46,47] semicolon[47,48] at-keyword[48,61|49,61] whitespace[61,62] ident[62,65] whitespace[65,66] left-parenthesis[66,67] ident[67,68] colon[68,69] number[69,70]integer right-parenthesis[70,71] semicolon[71,72] at-keyword[72,78|73,78] whitespace[78,79] left-parenthesis[79,80] ident[80,83] right-parenthesis[83,84] left-curly-bracket[84,85] ident[85,86] left-curly-bracket[86,87] ident[87,92] colon[92,93] ident[93,96] right-curly-bracket[96,97] right-curly-bracket[97,98] end=98
```

## parses: tree

```
Stylesheet[0,98]
  rules[0]: AtRule[0,23] name="custom-media" name[1,13]
    prelude[0]: Whitespace[13,14] value=" "
    prelude[1]: Ident[14,17] value="--b"
    prelude[2]: Whitespace[17,18] value=" "
    prelude[3]: SimpleBlock[18,23] value="("
      value: Ident[19,22] value="--a"
  rules[1]: AtRule[24,47] name="custom-media" name[25,37]
    prelude[0]: Whitespace[37,38] value=" "
    prelude[1]: Ident[38,41] value="--a"
    prelude[2]: Whitespace[41,42] value=" "
    prelude[3]: SimpleBlock[42,47] value="("
      value[0]: Ident[43,44] value="x"
      value[1]: Colon[44,45] value=":"
      value[2]: Number[45,46] value=1 integer value[45,46]
  rules[2]: AtRule[48,71] name="custom-media" name[49,61]
    prelude[0]: Whitespace[61,62] value=" "
    prelude[1]: Ident[62,65] value="--a"
    prelude[2]: Whitespace[65,66] value=" "
    prelude[3]: SimpleBlock[66,71] value="("
      value[0]: Ident[67,68] value="y"
      value[1]: Colon[68,69] value=":"
      value[2]: Number[69,70] value=1 integer value[69,70]
  rules[3]: AtRule[72,98] name="media" name[73,78] block[84,98]
    prelude[0]: Whitespace[78,79] value=" "
    prelude[1]: SimpleBlock[79,84] value="("
      value: Ident[80,83] value="--b"
    rules: QualifiedRule[85,97] block[86,97]
      prelude: Ident[85,86] value="a"
      declarations: Declaration[87,96] name="color" name[87,92] value[93,96]
        value: Ident[93,96] value="red"
```

## prints {"mode":"beautify"}: code

```
@custom-media --b (--a);
@custom-media --a (x:1);
@custom-media --a (y:1);
@media (--b) {
  a {
    color: red;
  }
}

```

## prints {"mode":"minify"}: code

```
@custom-media --b (--a);@custom-media --a (x:1);@custom-media --a (y:1);@media (--b){a{color:red}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 120"]},"transforms":{"customMedia":true}}: code

```
@media (y:1){a{color:red}}
```

## prints {"mode":"copy"}: code

```
@custom-media --b (--a);@custom-media --a (x:1);@custom-media --a (y:1);@media (--b){a{color:red}}
```
