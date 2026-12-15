## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] left-parenthesis[7,8] comment[8,23|10,21|8,10]/* ident[23,50] colon[50,51] whitespace[51,52] number[52,53]integer right-parenthesis[53,54] whitespace[54,55] left-curly-bracket[55,56] right-curly-bracket[56,57] end=57
```

## parses: tree

```
Stylesheet[0,57]
  rules: AtRule[0,57] name="media" name[1,6] block[55,57]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: SimpleBlock[7,54] value="("
      value[0]: Ident[23,50] value="MIN--moz-device-pixel-ratio"
      value[1]: Colon[50,51] value=":"
      value[2]: Whitespace[51,52] value=" "
      value[3]: Number[52,53] value=1 integer value[52,53]
    prelude[2]: Whitespace[54,55] value=" "
```

## prints {"mode":"beautify"}: code

```
@media (/* a comment */min--moz-device-pixel-ratio: 1) {
}

```

## prints {"mode":"copy"}: code

```
@media (/* a comment */MIN--moz-device-pixel-ratio: 1) {}
```
