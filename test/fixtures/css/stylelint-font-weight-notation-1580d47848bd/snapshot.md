## tokenizes: tokens

```
at-keyword[0,10|1,10] whitespace[10,11] left-curly-bracket[11,12] whitespace[12,13] ident[13,24] colon[24,25] whitespace[25,26] number[26,31]number comment[31,38|33,36|31,33]/* whitespace[38,39] number[39,44]number semicolon[44,45] whitespace[45,46] right-curly-bracket[46,47] end=47
```

## parses: tree

```
Stylesheet[0,47]
  rules: AtRule[0,47] name="font-face" name[1,10] block[11,47]
    prelude: Whitespace[10,11] value=" "
    declarations: Declaration[13,44] name="font-weight" name[13,24] value[26,44]
      value[0]: Number[26,31] value=400.5 value[26,31]
      value[1]: Whitespace[38,39] value=" "
      value[2]: Number[39,44] value=700.5 value[39,44]
```

## prints {"mode":"beautify"}: code

```
@font-face {
  font-weight: 400.5/*700*/ 700.5;
}

```

## prints {"mode":"minify"}: code

```
@font-face{font-weight:400.5 700.5}
```

## prints {"mode":"copy"}: code

```
@font-face { font-weight: 400.5/*700*/ 700.5; }
```
