## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] left-parenthesis[7,8] function[8,13|8,12] number[13,14]integer whitespace[14,15] delim[15,16] whitespace[16,17] number[17,18]integer right-parenthesis[18,19] delim[19,20] function[20,25|20,24] number[25,26]integer whitespace[26,27] delim[27,28] whitespace[28,29] number[29,30]integer right-parenthesis[30,31] delim[31,32] ident[32,35] right-parenthesis[35,36] left-curly-bracket[36,37] right-curly-bracket[37,38] end=38
```

## parses: tree

```
Stylesheet[0,38]
  rules: AtRule[0,38] name="media" name[1,6] block[36,38]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: SimpleBlock[7,36] value="("
      value[0]: Function[8,19] name="calc" name[8,12]
        value[0]: Number[13,14] value=1 integer value[13,14]
        value[1]: Whitespace[14,15] value=" "
        value[2]: Delim[15,16] value="+"
        value[3]: Whitespace[16,17] value=" "
        value[4]: Number[17,18] value=2 integer value[17,18]
      value[1]: Delim[19,20] value="/"
      value[2]: Function[20,31] name="calc" name[20,24]
        value[0]: Number[25,26] value=1 integer value[25,26]
        value[1]: Whitespace[26,27] value=" "
        value[2]: Delim[27,28] value="+"
        value[3]: Whitespace[28,29] value=" "
        value[4]: Number[29,30] value=2 integer value[29,30]
      value[3]: Delim[31,32] value="<"
      value[4]: Ident[32,35] value="foo"
```

## prints {"mode":"beautify"}: code

```
@media (calc(1 + 2)/calc(1 + 2)<foo) {
}

```

## prints {"mode":"copy"}: code

```
@media (calc(1 + 2)/calc(1 + 2)<foo){}
```
