## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] left-curly-bracket[7,8] whitespace[8,9] ident[9,26] colon[26,27] whitespace[27,28] ident[28,34] semicolon[34,35] whitespace[35,36] delim[36,37] ident[37,40] whitespace[40,41] left-curly-bracket[41,42] whitespace[42,43] ident[43,60] colon[60,61] whitespace[61,62] ident[62,67] semicolon[67,68] whitespace[68,69] ident[69,86] colon[86,87] whitespace[87,88] ident[88,93] semicolon[93,94] whitespace[94,95] right-curly-bracket[95,96] whitespace[96,97] right-curly-bracket[97,98] end=98
```

## parses: tree

```
Stylesheet[0,98]
  rules: AtRule[0,98] name="media" name[1,6] block[7,98]
    prelude: Whitespace[6,7] value=" "
    declarations: Declaration[9,34] name="--custom-property" name[9,26] value[28,34]
      value: Ident[28,34] value="orange"
    rules: QualifiedRule[36,96] block[41,96]
      prelude[0]: Delim[36,37] value="."
      prelude[1]: Ident[37,40] value="foo"
      prelude[2]: Whitespace[40,41] value=" "
      declarations[0]: Declaration[43,67] name="--custom-property" name[43,60] value[62,67]
        value: Ident[62,67] value="black"
      declarations[1]: Declaration[69,93] name="--custom-property" name[69,86] value[88,93]
        value: Ident[88,93] value="white"
```

## prints {"mode":"beautify"}: code

```
@media {
  --custom-property: orange;
  .foo {
    --custom-property: black;
    --custom-property: white;
  }
}

```

## prints {"mode":"minify"}: code

```
@media{--custom-property:orange;.foo{--custom-property:white}}
```

## prints {"mode":"copy"}: code

```
@media { --custom-property: orange; .foo { --custom-property: black; --custom-property: white; } }
```
