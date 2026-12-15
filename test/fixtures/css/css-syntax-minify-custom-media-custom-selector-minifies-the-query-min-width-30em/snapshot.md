## tokenizes: tokens

```
at-keyword[0,13|1,13] whitespace[13,14] ident[14,17] whitespace[17,18] left-parenthesis[18,19] ident[19,28] colon[28,29] dimension[29,33|29,31|31,33]integer right-parenthesis[33,34] whitespace[34,35] ident[35,38] whitespace[38,39] left-parenthesis[39,40] ident[40,49] colon[49,50] dimension[50,54|50,52|52,54]integer right-parenthesis[54,55] semicolon[55,56] at-keyword[56,62|57,62] whitespace[62,63] left-parenthesis[63,64] ident[64,67] right-parenthesis[67,68] left-curly-bracket[68,69] ident[69,70] left-curly-bracket[70,71] ident[71,76] colon[76,77] ident[77,80] right-curly-bracket[80,81] right-curly-bracket[81,82] end=82
```

## parses: tree

```
Stylesheet[0,82]
  rules[0]: AtRule[0,55] name="custom-media" name[1,13]
    prelude[0]: Whitespace[13,14] value=" "
    prelude[1]: Ident[14,17] value="--m"
    prelude[2]: Whitespace[17,18] value=" "
    prelude[3]: SimpleBlock[18,34] value="("
      value[0]: Ident[19,28] value="min-width"
      value[1]: Colon[28,29] value=":"
      value[2]: Dimension[29,33] name="em" value=30 integer name[31,33] value[29,31]
    prelude[4]: Whitespace[34,35] value=" "
    prelude[5]: Ident[35,38] value="and"
    prelude[6]: Whitespace[38,39] value=" "
    prelude[7]: SimpleBlock[39,55] value="("
      value[0]: Ident[40,49] value="max-width"
      value[1]: Colon[49,50] value=":"
      value[2]: Dimension[50,54] name="em" value=60 integer name[52,54] value[50,52]
  rules[1]: AtRule[56,82] name="media" name[57,62] block[68,82]
    prelude[0]: Whitespace[62,63] value=" "
    prelude[1]: SimpleBlock[63,68] value="("
      value: Ident[64,67] value="--m"
    rules: QualifiedRule[69,81] block[70,81]
      prelude: Ident[69,70] value="a"
      declarations: Declaration[71,80] name="color" name[71,76] value[77,80]
        value: Ident[77,80] value="red"
```

## prints {"mode":"beautify"}: code

```
@custom-media --m (min-width: 30em) and (max-width: 60em);
@media (--m) {
  a {
    color: red;
  }
}

```

## prints {"mode":"minify"}: code

```
@custom-media --m (30em<=width<=60em);@media (--m){a{color:red}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 120"]},"transforms":{"customMedia":true}}: code

```
@media (30em<=width<=60em){a{color:red}}
```

## prints {"mode":"copy"}: code

```
@custom-media --m (min-width:30em) and (max-width:60em);@media (--m){a{color:red}}
```
