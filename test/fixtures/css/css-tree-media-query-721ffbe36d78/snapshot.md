## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] left-parenthesis[7,8] number[8,9]integer delim[9,10] function[10,15|10,14] number[15,16]integer whitespace[16,17] delim[17,18] whitespace[18,19] number[19,20]integer right-parenthesis[20,21] delim[21,22] ident[22,25] right-parenthesis[25,26] left-curly-bracket[26,27] right-curly-bracket[27,28] end=28
```

## parses: tree

```
Stylesheet[0,28]
  rules: AtRule[0,28] name="media" name[1,6] block[26,28]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: SimpleBlock[7,26] value="("
      value[0]: Number[8,9] value=2 integer value[8,9]
      value[1]: Delim[9,10] value="/"
      value[2]: Function[10,21] name="calc" name[10,14]
        value[0]: Number[15,16] value=1 integer value[15,16]
        value[1]: Whitespace[16,17] value=" "
        value[2]: Delim[17,18] value="+"
        value[3]: Whitespace[18,19] value=" "
        value[4]: Number[19,20] value=2 integer value[19,20]
      value[3]: Delim[21,22] value="<"
      value[4]: Ident[22,25] value="foo"
```

## prints {"mode":"beautify"}: code

```
@media (2/calc(1 + 2)<foo) {
}

```

## prints {"mode":"copy"}: code

```
@media (2/calc(1 + 2)<foo){}
```
