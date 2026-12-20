## tokenizes: tokens

```
at-keyword[0,14|1,14] whitespace[14,15] ident[15,26] whitespace[26,27] left-curly-bracket[27,28] whitespace[28,29] ident[29,36] colon[36,37] whitespace[37,38] string[38,42|39,41] whitespace[42,43] string[43,46|44,45] whitespace[46,47] string[47,50|48,49] semicolon[50,51] whitespace[51,52] right-curly-bracket[52,53] end=53
```

## parses: tree

```
Stylesheet[0,53]
  rules: AtRule[0,53] name="counter-style" name[1,14] block[27,53]
    prelude[0]: Whitespace[14,15] value=" "
    prelude[1]: Ident[15,26] value="custom-list"
    prelude[2]: Whitespace[26,27] value=" "
    declarations: Declaration[29,50] name="symbols" name[29,36] value[38,50]
      value[0]: String[38,42] value="- " value[39,41]
      value[1]: Whitespace[42,43] value=" "
      value[2]: String[43,46] value="◦" value[44,45]
      value[3]: Whitespace[46,47] value=" "
      value[4]: String[47,50] value="‣" value[48,49]
```

## prints {"mode":"beautify"}: code

```
@counter-style custom-list {
  symbols: "- " "◦" "‣";
}

```

## prints {"mode":"minify"}: code

```
@counter-style custom-list{symbols:"- ""◦""‣"}
```

## prints {"mode":"copy"}: code

```
@counter-style custom-list { symbols: "- " "◦" "‣"; }
```
