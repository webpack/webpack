## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] left-parenthesis[7,8] ident[8,11] colon[11,12] number[12,13]integer delim[13,14] function[14,19|14,18] number[19,20]integer whitespace[20,21] delim[21,22] whitespace[22,23] number[23,24]integer right-parenthesis[24,25] right-parenthesis[25,26] left-curly-bracket[26,27] right-curly-bracket[27,28] end=28
```

## parses: tree

```
Stylesheet[0,28]
  rules: AtRule[0,28] name="media" name[1,6] block[26,28]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: SimpleBlock[7,26] value="("
      value[0]: Ident[8,11] value="foo"
      value[1]: Colon[11,12] value=":"
      value[2]: Number[12,13] value=1 integer value[12,13]
      value[3]: Delim[13,14] value="/"
      value[4]: Function[14,25] name="calc" name[14,18]
        value[0]: Number[19,20] value=2 integer value[19,20]
        value[1]: Whitespace[20,21] value=" "
        value[2]: Delim[21,22] value="+"
        value[3]: Whitespace[22,23] value=" "
        value[4]: Number[23,24] value=3 integer value[23,24]
```

## prints {"mode":"beautify"}: code

```
@media (foo:1/calc(2 + 3)) {
}

```

## prints {"mode":"copy"}: code

```
@media (foo:1/calc(2 + 3)){}
```
