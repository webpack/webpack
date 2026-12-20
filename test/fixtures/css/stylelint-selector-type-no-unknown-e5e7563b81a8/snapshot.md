## tokenizes: tokens

```
comment[0,58|2,56|0,2]/* whitespace[58,59] ident[59,66] comma[66,67] whitespace[67,68] comment[68,126|70,124|68,70]/* whitespace[126,127] ident[127,134] comma[134,135] whitespace[135,136] comment[136,194|138,192|136,138]/* whitespace[194,195] ident[195,202] whitespace[202,203] left-curly-bracket[203,204] right-curly-bracket[204,205] end=205
```

## parses: tree

```
Stylesheet[58,205]
  rules: QualifiedRule[59,205] block[203,205]
    prelude[0]: Ident[59,66] value="unknown"
    prelude[1]: Comma[66,67] value=","
    prelude[2]: Whitespace[67,68] value=" "
    prelude[3]: Whitespace[126,127] value="\n"
    prelude[4]: Ident[127,134] value="unknown"
    prelude[5]: Comma[134,135] value=","
    prelude[6]: Whitespace[135,136] value="\n"
    prelude[7]: Whitespace[194,195] value="\n"
    prelude[8]: Ident[195,202] value="unknown"
    prelude[9]: Whitespace[202,203] value="\n"
```

## prints {"mode":"beautify"}: code

```
/* stylelint-disable-next-line selector-type-no-unknown */
unknown, /* stylelint-disable-next-line selector-type-no-unknown */
unknown,
/* stylelint-disable-next-line selector-type-no-unknown */
unknown {
}

```

## prints {"mode":"copy"}: code

```
/* stylelint-disable-next-line selector-type-no-unknown */
unknown, /* stylelint-disable-next-line selector-type-no-unknown */
unknown,
/* stylelint-disable-next-line selector-type-no-unknown */
unknown
{}
```
