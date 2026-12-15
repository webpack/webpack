## tokenizes: tokens

```
comment[0,55|2,53|0,2]/* whitespace[55,56] colon[56,57] function[57,61|57,60] ident[61,62] comma[62,63] whitespace[63,64] ident[64,67] right-parenthesis[67,68] comma[68,69] whitespace[69,70] comment[70,125|72,123|70,72]/* whitespace[125,126] colon[126,127] function[127,131|127,130] ident[131,132] comma[132,133] whitespace[133,134] ident[134,137] right-parenthesis[137,138] comma[138,139] whitespace[139,140] comment[140,195|142,193|140,142]/* whitespace[195,196] colon[196,197] function[197,201|197,200] ident[201,202] comma[202,203] whitespace[203,204] ident[204,207] right-parenthesis[207,208] whitespace[208,209] left-curly-bracket[209,210] right-curly-bracket[210,211] end=211
```

## parses: tree

```
Stylesheet[55,211]
  rules: QualifiedRule[56,211] block[209,211]
    prelude[0]: Colon[56,57] value=":"
    prelude[1]: Function[57,68] name="not" name[57,60]
      value[0]: Ident[61,62] value="a"
      value[1]: Comma[62,63] value=","
      value[2]: Whitespace[63,64] value=" "
      value[3]: Ident[64,67] value="div"
    prelude[2]: Comma[68,69] value=","
    prelude[3]: Whitespace[69,70] value=" "
    prelude[4]: Whitespace[125,126] value="\n"
    prelude[5]: Colon[126,127] value=":"
    prelude[6]: Function[127,138] name="not" name[127,130]
      value[0]: Ident[131,132] value="a"
      value[1]: Comma[132,133] value=","
      value[2]: Whitespace[133,134] value=" "
      value[3]: Ident[134,137] value="div"
    prelude[7]: Comma[138,139] value=","
    prelude[8]: Whitespace[139,140] value="\n"
    prelude[9]: Whitespace[195,196] value="\n"
    prelude[10]: Colon[196,197] value=":"
    prelude[11]: Function[197,208] name="not" name[197,200]
      value[0]: Ident[201,202] value="a"
      value[1]: Comma[202,203] value=","
      value[2]: Whitespace[203,204] value=" "
      value[3]: Ident[204,207] value="div"
    prelude[12]: Whitespace[208,209] value="\n"
```

## prints {"mode":"beautify"}: code

```
/* stylelint-disable-next-line selector-not-notation */
:not(a, div), /* stylelint-disable-next-line selector-not-notation */
:not(a, div),
/* stylelint-disable-next-line selector-not-notation */
:not(a, div) {
}

```

## prints {"mode":"copy"}: code

```
/* stylelint-disable-next-line selector-not-notation */
:not(a, div), /* stylelint-disable-next-line selector-not-notation */
:not(a, div),
/* stylelint-disable-next-line selector-not-notation */
:not(a, div)
{}
```
