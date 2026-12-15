## tokenizes: tokens

```
colon[0,1] function[1,9|1,8] ident[9,10] right-parenthesis[10,11] whitespace[11,12] left-curly-bracket[12,13] right-curly-bracket[13,14] whitespace[14,15] colon[15,16] ident[16,25] colon[25,26] colon[26,27] ident[27,35] whitespace[35,36] left-curly-bracket[36,37] right-curly-bracket[37,38] whitespace[38,39] colon[39,40] function[40,45|40,44] ident[45,50] right-parenthesis[50,51] whitespace[51,52] left-curly-bracket[52,53] right-curly-bracket[53,54] end=54
```

## parses: tree

```
Stylesheet[0,54]
  rules[0]: QualifiedRule[0,14] block[12,14]
    prelude[0]: Colon[0,1] value=":"
    prelude[1]: Function[1,11] name="matches" name[1,8]
      value: Ident[9,10] value="a"
    prelude[2]: Whitespace[11,12] value=" "
  rules[1]: QualifiedRule[15,38] block[36,38]
    prelude[0]: Colon[15,16] value=":"
    prelude[1]: Ident[16,25] value="top-layer"
    prelude[2]: Colon[25,26] value=":"
    prelude[3]: Colon[26,27] value=":"
    prelude[4]: Ident[27,35] value="backdrop"
    prelude[5]: Whitespace[35,36] value=" "
  rules[2]: QualifiedRule[39,54] block[52,54]
    prelude[0]: Colon[39,40] value=":"
    prelude[1]: Function[40,51] name="drop" name[40,44]
      value: Ident[45,50] value="valid"
    prelude[2]: Whitespace[51,52] value=" "
```

## prints {"mode":"beautify"}: code

```
:matches(a) {
}
:top-layer::backdrop {
}
:drop(valid) {
}

```

## prints {"mode":"copy"}: code

```
:matches(a) {}
:top-layer::backdrop {}
:drop(valid) {}
```
