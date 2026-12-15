## tokenizes: tokens

```
left-square-bracket[0,1] ident[1,16] delim[16,17] delim[17,18] string[18,35|19,34] right-square-bracket[35,36] comma[36,37] left-square-bracket[37,38] ident[38,53] delim[53,54] delim[54,55] string[55,72|56,71] right-square-bracket[72,73] comma[73,74] left-square-bracket[74,75] ident[75,90] delim[90,91] delim[91,92] string[92,109|93,108] right-square-bracket[109,110] comma[110,111] left-square-bracket[111,112] ident[112,127] delim[127,128] delim[128,129] string[129,146|130,145] right-square-bracket[146,147] left-curly-bracket[147,148] ident[148,153] colon[153,154] ident[154,157] right-curly-bracket[157,158] end=158
```

## parses: tree

```
Stylesheet[0,158]
  rules: QualifiedRule[0,158] block[147,158]
    prelude[0]: SimpleBlock[0,36] value="["
      value[0]: Ident[1,16] value="data-weird-attr"
      value[1]: Delim[16,17] value="*"
      value[2]: Delim[17,18] value="="
      value[3]: String[18,35] value="Something=weird" value[19,34]
    prelude[1]: Comma[36,37] value=","
    prelude[2]: SimpleBlock[37,73] value="["
      value[0]: Ident[38,53] value="data-weird-attr"
      value[1]: Delim[53,54] value="^"
      value[2]: Delim[54,55] value="="
      value[3]: String[55,72] value="Something=weird" value[56,71]
    prelude[3]: Comma[73,74] value=","
    prelude[4]: SimpleBlock[74,110] value="["
      value[0]: Ident[75,90] value="data-weird-attr"
      value[1]: Delim[90,91] value="$"
      value[2]: Delim[91,92] value="="
      value[3]: String[92,109] value="Something=weird" value[93,108]
    prelude[5]: Comma[110,111] value=","
    prelude[6]: SimpleBlock[111,147] value="["
      value[0]: Ident[112,127] value="data-weird-attr"
      value[1]: Delim[127,128] value="|"
      value[2]: Delim[128,129] value="="
      value[3]: String[129,146] value="Something=weird" value[130,145]
    declarations: Declaration[148,157] name="color" name[148,153] value[154,157]
      value: Ident[154,157] value="red"
```

## prints {"mode":"beautify"}: code

```
[data-weird-attr*="Something=weird"],
[data-weird-attr^="Something=weird"],
[data-weird-attr$="Something=weird"],
[data-weird-attr|="Something=weird"] {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
[data-weird-attr$="Something=weird"],[data-weird-attr*="Something=weird"],[data-weird-attr^="Something=weird"],[data-weird-attr|="Something=weird"]{color:red}
```

## prints {"mode":"copy"}: code

```
[data-weird-attr*="Something=weird"],[data-weird-attr^="Something=weird"],[data-weird-attr$="Something=weird"],[data-weird-attr|="Something=weird"]{color:red}
```
