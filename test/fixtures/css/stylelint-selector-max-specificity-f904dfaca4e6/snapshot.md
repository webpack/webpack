## tokenizes: tokens

```
comment[0,58|2,56|0,2]/* whitespace[58,59] delim[59,60] ident[60,62] whitespace[62,63] delim[63,64] ident[64,66] comma[66,67] whitespace[67,68] comment[68,126|70,124|68,70]/* whitespace[126,127] delim[127,128] ident[128,130] whitespace[130,131] delim[131,132] ident[132,134] comma[134,135] whitespace[135,136] comment[136,194|138,192|136,138]/* whitespace[194,195] delim[195,196] ident[196,198] whitespace[198,199] delim[199,200] ident[200,202] whitespace[202,203] left-curly-bracket[203,204] right-curly-bracket[204,205] end=205
```

## parses: tree

```
Stylesheet[58,205]
  rules: QualifiedRule[59,205] block[203,205]
    prelude[0]: Delim[59,60] value="."
    prelude[1]: Ident[60,62] value="ab"
    prelude[2]: Whitespace[62,63] value=" "
    prelude[3]: Delim[63,64] value="."
    prelude[4]: Ident[64,66] value="ab"
    prelude[5]: Comma[66,67] value=","
    prelude[6]: Whitespace[67,68] value=" "
    prelude[7]: Whitespace[126,127] value="\n"
    prelude[8]: Delim[127,128] value="."
    prelude[9]: Ident[128,130] value="ab"
    prelude[10]: Whitespace[130,131] value=" "
    prelude[11]: Delim[131,132] value="."
    prelude[12]: Ident[132,134] value="ab"
    prelude[13]: Comma[134,135] value=","
    prelude[14]: Whitespace[135,136] value="\n"
    prelude[15]: Whitespace[194,195] value="\n"
    prelude[16]: Delim[195,196] value="."
    prelude[17]: Ident[196,198] value="ab"
    prelude[18]: Whitespace[198,199] value=" "
    prelude[19]: Delim[199,200] value="."
    prelude[20]: Ident[200,202] value="ab"
    prelude[21]: Whitespace[202,203] value="\n"
```

## prints {"mode":"beautify"}: code

```
/* stylelint-disable-next-line selector-max-specificity */
.ab .ab, /* stylelint-disable-next-line selector-max-specificity */
.ab .ab,
/* stylelint-disable-next-line selector-max-specificity */
  .ab
  .ab {
}

```

## prints {"mode":"copy"}: code

```
/* stylelint-disable-next-line selector-max-specificity */
.ab .ab, /* stylelint-disable-next-line selector-max-specificity */
.ab .ab,
/* stylelint-disable-next-line selector-max-specificity */
.ab .ab
{}
```
