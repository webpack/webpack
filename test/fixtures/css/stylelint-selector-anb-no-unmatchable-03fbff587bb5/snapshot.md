## tokenizes: tokens

```
comment[0,61|2,59|0,2]/* whitespace[61,62] ident[62,63] colon[63,64] function[64,74|64,73] number[74,75]integer right-parenthesis[75,76] comma[76,77] whitespace[77,78] comment[78,139|80,137|78,80]/* whitespace[139,140] ident[140,141] colon[141,142] function[142,152|142,151] number[152,153]integer right-parenthesis[153,154] comma[154,155] whitespace[155,156] comment[156,217|158,215|156,158]/* whitespace[217,218] ident[218,219] colon[219,220] function[220,230|220,229] number[230,231]integer right-parenthesis[231,232] whitespace[232,233] left-curly-bracket[233,234] right-curly-bracket[234,235] end=235
```

## parses: tree

```
Stylesheet[61,235]
  rules: QualifiedRule[62,235] block[233,235]
    prelude[0]: Ident[62,63] value="a"
    prelude[1]: Colon[63,64] value=":"
    prelude[2]: Function[64,76] name="nth-child" name[64,73]
      value: Number[74,75] value=0 integer value[74,75]
    prelude[3]: Comma[76,77] value=","
    prelude[4]: Whitespace[77,78] value=" "
    prelude[5]: Whitespace[139,140] value="\n"
    prelude[6]: Ident[140,141] value="b"
    prelude[7]: Colon[141,142] value=":"
    prelude[8]: Function[142,154] name="nth-child" name[142,151]
      value: Number[152,153] value=0 integer value[152,153]
    prelude[9]: Comma[154,155] value=","
    prelude[10]: Whitespace[155,156] value="\n"
    prelude[11]: Whitespace[217,218] value="\n"
    prelude[12]: Ident[218,219] value="c"
    prelude[13]: Colon[219,220] value=":"
    prelude[14]: Function[220,232] name="nth-child" name[220,229]
      value: Number[230,231] value=0 integer value[230,231]
    prelude[15]: Whitespace[232,233] value="\n"
```

## prints {"mode":"beautify"}: code

```
/* stylelint-disable-next-line selector-anb-no-unmatchable */
a:nth-child(0), /* stylelint-disable-next-line selector-anb-no-unmatchable */
b:nth-child(0),
/* stylelint-disable-next-line selector-anb-no-unmatchable */
c:nth-child(0) {
}

```

## prints {"mode":"copy"}: code

```
/* stylelint-disable-next-line selector-anb-no-unmatchable */
a:nth-child(0), /* stylelint-disable-next-line selector-anb-no-unmatchable */
b:nth-child(0),
/* stylelint-disable-next-line selector-anb-no-unmatchable */
c:nth-child(0)
{}
```
