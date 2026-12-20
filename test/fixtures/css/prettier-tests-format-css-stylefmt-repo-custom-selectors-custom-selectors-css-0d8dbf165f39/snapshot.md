## tokenizes: tokens

```
at-keyword[0,16|1,16] whitespace[16,18] colon[18,19] ident[19,27] whitespace[27,32] ident[32,38] comma[38,39] delim[39,40] ident[40,46] semicolon[46,47] whitespace[47,48] at-keyword[48,64|49,64] whitespace[64,71] colon[71,72] ident[72,79] whitespace[79,84] colon[84,85] ident[85,90] comma[90,91] colon[91,92] ident[92,97] whitespace[97,103] semicolon[103,104] whitespace[104,106] colon[106,107] ident[107,115] whitespace[115,116] left-curly-bracket[116,117] ident[117,124] colon[124,125] whitespace[125,126] ident[126,138] semicolon[138,139] whitespace[139,140] right-curly-bracket[140,141] colon[141,142] ident[142,150] colon[150,151] ident[151,158] left-curly-bracket[158,159] whitespace[159,162] ident[162,177] colon[177,178] ident[178,187] semicolon[187,188] whitespace[188,189] right-curly-bracket[189,190] whitespace[190,191] end=191
```

## parses: tree

```
Stylesheet[0,191]
  rules[0]: AtRule[0,46] name="custom-selector" name[1,16]
    prelude[0]: Whitespace[16,18] value="  "
    prelude[1]: Colon[18,19] value=":"
    prelude[2]: Ident[19,27] value="--button"
    prelude[3]: Whitespace[27,32] value="     "
    prelude[4]: Ident[32,38] value="button"
    prelude[5]: Comma[38,39] value=","
    prelude[6]: Delim[39,40] value="."
    prelude[7]: Ident[40,46] value="button"
  rules[1]: AtRule[48,103] name="custom-selector" name[49,64]
    prelude[0]: Whitespace[64,71] value="       "
    prelude[1]: Colon[71,72] value=":"
    prelude[2]: Ident[72,79] value="--enter"
    prelude[3]: Whitespace[79,84] value="     "
    prelude[4]: Colon[84,85] value=":"
    prelude[5]: Ident[85,90] value="hover"
    prelude[6]: Comma[90,91] value=","
    prelude[7]: Colon[91,92] value=":"
    prelude[8]: Ident[92,97] value="focus"
    prelude[9]: Whitespace[97,103] value="      "
  rules[2]: QualifiedRule[106,141] block[116,141]
    prelude[0]: Colon[106,107] value=":"
    prelude[1]: Ident[107,115] value="--button"
    prelude[2]: Whitespace[115,116] value=" "
    declarations: Declaration[117,138] name="display" name[117,124] value[126,138]
      value: Ident[126,138] value="inline-block"
  rules[3]: QualifiedRule[141,190] block[158,190]
    prelude[0]: Colon[141,142] value=":"
    prelude[1]: Ident[142,150] value="--button"
    prelude[2]: Colon[150,151] value=":"
    prelude[3]: Ident[151,158] value="--enter"
    declarations: Declaration[162,187] name="text-decoration" name[162,177] value[178,187]
      value: Ident[178,187] value="underline"
```

## prints {"mode":"beautify"}: code

```
@custom-selector :--button button, .button;
@custom-selector :--enter :hover, :focus;

:--button {
  display: inline-block;
}
:--button:--enter {
  text-decoration: underline;
}

```

## prints {"mode":"minify"}: code

```
@custom-selector :--button button,.button;@custom-selector :--enter :hover,:focus;:--button{display:inline-block}:--button:--enter{text-decoration:underline}
```

## prints {"mode":"copy"}: code

```
@custom-selector  :--button     button,.button;
@custom-selector       :--enter     :hover,:focus      ;

:--button {display: inline-block;
}:--button:--enter{
  text-decoration:underline;
}

```
