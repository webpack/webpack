## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] left-parenthesis[7,8] function[8,13|8,12] number[13,14]integer whitespace[14,15] delim[15,16] whitespace[16,17] number[17,18]integer right-parenthesis[18,19] delim[19,20] number[20,21]integer delim[21,22] ident[22,25] right-parenthesis[25,26] left-curly-bracket[26,27] right-curly-bracket[27,28] end=28
```

## parses: tree

```
Stylesheet[0,28]
  rules: AtRule[0,28] name="media" name[1,6] block[26,28]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: SimpleBlock[7,26] value="("
      value[0]: Function[8,19] name="calc" name[8,12]
        value[0]: Number[13,14] value=1 integer value[13,14]
        value[1]: Whitespace[14,15] value=" "
        value[2]: Delim[15,16] value="+"
        value[3]: Whitespace[16,17] value=" "
        value[4]: Number[17,18] value=2 integer value[17,18]
      value[1]: Delim[19,20] value="/"
      value[2]: Number[20,21] value=2 integer value[20,21]
      value[3]: Delim[21,22] value="<"
      value[4]: Ident[22,25] value="foo"
```

## prints {"mode":"beautify"}: code

```
@media (calc(1 + 2)/2<foo) {
}

```

## prints {"mode":"copy"}: code

```
@media (calc(1 + 2)/2<foo){}
```
