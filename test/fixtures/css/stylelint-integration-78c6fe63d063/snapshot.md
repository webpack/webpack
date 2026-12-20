## tokenizes: tokens

```
whitespace[0,7] comment[7,45|9,43|7,9]/* whitespace[45,52] ident[52,53] whitespace[53,54] left-curly-bracket[54,55] whitespace[55,56] ident[56,59] colon[59,60] whitespace[60,61] dimension[61,68|61,66|66,68]number semicolon[68,69] whitespace[69,70] right-curly-bracket[70,71] whitespace[71,78] comment[78,115|80,113|78,80]/* whitespace[115,120] end=120
```

## parses: tree

```
Stylesheet[0,120]
  rules: QualifiedRule[52,71] block[54,71]
    prelude[0]: Ident[52,53] value="a"
    prelude[1]: Whitespace[53,54] value=" "
    declarations: Declaration[56,68] name="top" name[56,59] value[61,68]
      value: Dimension[61,68] name="px" value=0.123 name[66,68] value[61,66]
```

## prints {"mode":"beautify"}: code

```
/* stylelint-disable block-no-empty */
a {
  top: 0.123px;
}
/* stylelint-enable block-no-empty */

```

## prints {"mode":"minify"}: code

```
a{top:.123px}
```

## prints {"mode":"copy"}: code

```

      /* stylelint-disable block-no-empty */
      a { top: 0.123px; }
      /* stylelint-enable block-no-empty */
    
```
