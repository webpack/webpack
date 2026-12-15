## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,22] colon[22,23] whitespace[23,24] function[24,28|24,27] ident[28,38] right-parenthesis[38,39] whitespace[39,40] dimension[40,43|40,41|41,43]integer whitespace[43,44] function[44,48|44,47] ident[48,58] right-parenthesis[58,59] semicolon[59,60] whitespace[60,61] ident[61,82] colon[82,83] whitespace[83,84] function[84,88|84,87] ident[88,99] right-parenthesis[99,100] whitespace[100,101] dimension[101,104|101,102|102,104]integer semicolon[104,105] whitespace[105,106] ident[106,125] colon[125,126] whitespace[126,127] string[127,142|128,141] whitespace[142,143] string[143,157|144,156] whitespace[157,158] string[158,173|159,172] semicolon[173,174] whitespace[174,175] right-curly-bracket[175,176] end=176
```

## parses: tree

```
Stylesheet[0,176]
  rules: QualifiedRule[0,176] block[2,176]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations[0]: Declaration[4,59] name="grid-template-rows" name[4,22] value[24,59]
      value[0]: Function[24,39] name="var" name[24,27]
        value: Ident[28,38] value="--header-h"
      value[1]: Whitespace[39,40] value=" "
      value[2]: Dimension[40,43] name="fr" value=1 integer name[41,43] value[40,41]
      value[3]: Whitespace[43,44] value=" "
      value[4]: Function[44,59] name="var" name[44,47]
        value: Ident[48,58] value="--footer-h"
    declarations[1]: Declaration[61,104] name="grid-template-columns" name[61,82] value[84,104]
      value[0]: Function[84,100] name="var" name[84,87]
        value: Ident[88,99] value="--toolbar-w"
      value[1]: Whitespace[100,101] value=" "
      value[2]: Dimension[101,104] name="fr" value=1 integer name[102,104] value[101,102]
    declarations[2]: Declaration[106,173] name="grid-template-areas" name[106,125] value[127,173]
      value[0]: String[127,142] value="header header" value[128,141]
      value[1]: Whitespace[142,143] value=" "
      value[2]: String[143,157] value="toolbar main" value[144,156]
      value[3]: Whitespace[157,158] value=" "
      value[4]: String[158,173] value="footer footer" value[159,172]
```

## prints {"mode":"beautify"}: code

```
a {
  grid-template-rows: var(--header-h) 1fr var(--footer-h);
  grid-template-columns: var(--toolbar-w) 1fr;
  grid-template-areas: "header header" "toolbar main" "footer footer";
}

```

## prints {"mode":"minify"}: code

```
a{grid-template-rows:var(--header-h)1fr var(--footer-h);grid-template-columns:var(--toolbar-w)1fr;grid-template-areas:"header header""toolbar main""footer footer"}
```

## prints {"mode":"copy"}: code

```
a { grid-template-rows: var(--header-h) 1fr var(--footer-h); grid-template-columns: var(--toolbar-w) 1fr; grid-template-areas: "header header" "toolbar main" "footer footer"; }
```
