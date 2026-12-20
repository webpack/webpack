## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] ident[7,12] left-curly-bracket[12,13] delim[13,14] ident[14,15] colon[15,16] colon[16,17] ident[17,33] comma[33,34] delim[34,35] ident[35,36] colon[36,37] colon[37,38] ident[38,54] left-curly-bracket[54,55] ident[55,62] colon[62,63] number[63,64]integer right-curly-bracket[64,65] delim[65,66] ident[66,67] colon[67,68] colon[68,69] ident[69,80] left-curly-bracket[80,81] ident[81,86] colon[86,87] ident[87,90] right-curly-bracket[90,91] delim[91,92] ident[92,93] colon[93,94] colon[94,95] ident[95,106] left-curly-bracket[106,107] ident[107,112] colon[112,113] ident[113,117] right-curly-bracket[117,118] right-curly-bracket[118,119] end=119
```

## parses: tree

```
Stylesheet[0,119]
  rules: AtRule[0,119] name="media" name[1,6] block[12,119]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,12] value="print"
    rules[0]: QualifiedRule[13,65] block[54,65]
      prelude[0]: Delim[13,14] value="."
      prelude[1]: Ident[14,15] value="a"
      prelude[2]: Colon[15,16] value=":"
      prelude[3]: Colon[16,17] value=":"
      prelude[4]: Ident[17,33] value="-moz-placeholder"
      prelude[5]: Comma[33,34] value=","
      prelude[6]: Delim[34,35] value="."
      prelude[7]: Ident[35,36] value="b"
      prelude[8]: Colon[36,37] value=":"
      prelude[9]: Colon[37,38] value=":"
      prelude[10]: Ident[38,54] value="-moz-placeholder"
      declarations: Declaration[55,64] name="opacity" name[55,62] value[63,64]
        value: Number[63,64] value=1 integer value[63,64]
    rules[1]: QualifiedRule[65,91] block[80,91]
      prelude[0]: Delim[65,66] value="."
      prelude[1]: Ident[66,67] value="a"
      prelude[2]: Colon[67,68] value=":"
      prelude[3]: Colon[68,69] value=":"
      prelude[4]: Ident[69,80] value="placeholder"
      declarations: Declaration[81,90] name="color" name[81,86] value[87,90]
        value: Ident[87,90] value="red"
    rules[2]: QualifiedRule[91,118] block[106,118]
      prelude[0]: Delim[91,92] value="."
      prelude[1]: Ident[92,93] value="b"
      prelude[2]: Colon[93,94] value=":"
      prelude[3]: Colon[94,95] value=":"
      prelude[4]: Ident[95,106] value="placeholder"
      declarations: Declaration[107,117] name="color" name[107,112] value[113,117]
        value: Ident[113,117] value="blue"
```

## prints {"mode":"beautify"}: code

```
@media print {
  .a::-moz-placeholder,
  .b::-moz-placeholder {
    opacity: 1;
  }
  .a::placeholder {
    color: red;
  }
  .b::placeholder {
    color: blue;
  }
}

```

## prints {"mode":"minify"}: code

```
@media print{.a::-moz-placeholder,.b::-moz-placeholder{opacity:1}.a::placeholder{color:red}.b::placeholder{color:blue}}
```

## prints {"mode":"minify","environment":{"browsers":["firefox 120"]}}: code

```
@media print{.a::placeholder{color:red}.b::placeholder{color:blue}}
```

## prints {"mode":"copy"}: code

```
@media print{.a::-moz-placeholder,.b::-moz-placeholder{opacity:1}.a::placeholder{color:red}.b::placeholder{color:blue}}
```
