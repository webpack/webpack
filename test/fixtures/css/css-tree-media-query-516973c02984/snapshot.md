## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] left-parenthesis[7,8] function[8,13|8,12] number[13,14]integer whitespace[14,17] delim[17,18] whitespace[18,21] number[21,22]integer right-parenthesis[22,23] whitespace[23,24] delim[24,25] whitespace[25,26] function[26,31|26,30] right-parenthesis[31,32] whitespace[32,33] delim[33,34] whitespace[34,35] function[35,39|35,38] number[39,40]integer comma[40,41] whitespace[41,42] number[42,43]integer right-parenthesis[43,44] right-parenthesis[44,45] left-curly-bracket[45,46] right-curly-bracket[46,47] end=47
```

## parses: tree

```
Stylesheet[0,47]
  rules: AtRule[0,47] name="media" name[1,6] block[45,47]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: SimpleBlock[7,45] value="("
      value[0]: Function[8,23] name="calc" name[8,12]
        value[0]: Number[13,14] value=1 integer value[13,14]
        value[1]: Whitespace[14,17] value="   "
        value[2]: Delim[17,18] value="+"
        value[3]: Whitespace[18,21] value="   "
        value[4]: Number[21,22] value=2 integer value[21,22]
      value[1]: Whitespace[23,24] value=" "
      value[2]: Delim[24,25] value="<"
      value[3]: Whitespace[25,26] value=" "
      value[4]: Function[26,32] name="calc" name[26,30]
      value[5]: Whitespace[32,33] value=" "
      value[6]: Delim[33,34] value="<"
      value[7]: Whitespace[34,35] value=" "
      value[8]: Function[35,44] name="max" name[35,38]
        value[0]: Number[39,40] value=1 integer value[39,40]
        value[1]: Comma[40,41] value=","
        value[2]: Whitespace[41,42] value=" "
        value[3]: Number[42,43] value=2 integer value[42,43]
```

## prints {"mode":"beautify"}: code

```
@media (calc(1   +   2) < calc() < max(1, 2)) {
}

```

## prints {"mode":"copy"}: code

```
@media (calc(1   +   2) < calc() < max(1, 2)){}
```
