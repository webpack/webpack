## tokenizes: tokens

```
colon[0,1] ident[1,8] comma[8,9] whitespace[9,10] colon[10,11] function[11,19|11,18] number[19,20]integer comma[20,21] whitespace[21,22] number[22,23]integer right-parenthesis[23,24] comma[24,25] whitespace[25,26] colon[26,27] function[27,35|27,34] ident[35,38] right-parenthesis[38,39] whitespace[39,40] left-curly-bracket[40,41] whitespace[41,42] right-curly-bracket[42,43] end=43
```

## parses: tree

```
Stylesheet[0,43]
  rules: QualifiedRule[0,43] block[40,43]
    prelude[0]: Colon[0,1] value=":"
    prelude[1]: Ident[1,8] value="heading"
    prelude[2]: Comma[8,9] value=","
    prelude[3]: Whitespace[9,10] value=" "
    prelude[4]: Colon[10,11] value=":"
    prelude[5]: Function[11,24] name="heading" name[11,18]
      value[0]: Number[19,20] value=1 integer value[19,20]
      value[1]: Comma[20,21] value=","
      value[2]: Whitespace[21,22] value=" "
      value[3]: Number[22,23] value=4 integer value[22,23]
    prelude[6]: Comma[24,25] value=","
    prelude[7]: Whitespace[25,26] value=" "
    prelude[8]: Colon[26,27] value=":"
    prelude[9]: Function[27,39] name="heading" name[27,34]
      value: Ident[35,38] value="odd"
    prelude[10]: Whitespace[39,40] value=" "
```

## prints {"mode":"beautify"}: code

```
:heading,
:heading(1, 4),
:heading(odd) {
}

```

## prints {"mode":"copy"}: code

```
:heading, :heading(1, 4), :heading(odd) { }
```
