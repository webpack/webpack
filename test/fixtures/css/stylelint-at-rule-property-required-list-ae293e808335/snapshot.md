## tokenizes: tokens

```
at-keyword[0,10|1,10] whitespace[10,11] left-curly-bracket[11,12] whitespace[12,13] ident[13,25] colon[25,26] whitespace[26,27] ident[27,31] semicolon[31,32] whitespace[32,33] ident[33,44] colon[44,45] whitespace[45,46] string[46,52|47,51] semicolon[52,53] whitespace[53,54] ident[54,57] colon[57,58] whitespace[58,59] function[59,63|59,62] string[63,68|64,67] right-parenthesis[68,69] semicolon[69,70] whitespace[70,71] comment[71,80|73,78|71,73]/* whitespace[80,81] right-curly-bracket[81,82] end=82
```

## parses: tree

```
Stylesheet[0,82]
  rules: AtRule[0,82] name="font-face" name[1,10] block[11,82]
    prelude: Whitespace[10,11] value=" "
    declarations[0]: Declaration[13,31] name="font-display" name[13,25] value[27,31]
      value: Ident[27,31] value="auto"
    declarations[1]: Declaration[33,52] name="font-family" name[33,44] value[46,52]
      value: String[46,52] value="Arvo" value[47,51]
    declarations[2]: Declaration[54,69] name="src" name[54,57] value[59,69]
      value: Function[59,69] name="url" name[59,62]
        value: String[63,68] value="abc" value[64,67]
```

## prints {"mode":"beautify"}: code

```
@font-face {
  font-display: auto;
  font-family: "Arvo";
  src: url("abc"); /* IE9 */
}

```

## prints {"mode":"minify"}: code

```
@font-face{font-display:auto;font-family:Arvo;src:url(abc)}
```

## prints {"mode":"copy"}: code

```
@font-face { font-display: auto; font-family: 'Arvo'; src: url('abc'); /* IE9 */ }
```
