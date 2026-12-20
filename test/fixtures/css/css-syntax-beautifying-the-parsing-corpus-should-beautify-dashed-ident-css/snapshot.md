## tokenizes: tokens

```
colon[0,1] ident[1,5] whitespace[5,6] left-curly-bracket[6,7] whitespace[7,8] ident[8,20] colon[20,21] whitespace[21,22] hash[22,26|23,26] semicolon[26,27] whitespace[27,28] ident[28,42] colon[42,43] whitespace[43,44] hash[44,48|45,48] semicolon[48,49] whitespace[49,50] right-curly-bracket[50,51] delim[51,52] ident[52,55] whitespace[55,56] left-curly-bracket[56,57] whitespace[57,58] ident[58,68] colon[68,69] whitespace[69,70] ident[70,74] semicolon[74,75] whitespace[75,76] right-curly-bracket[76,77] hash[77,81|78,81]# whitespace[81,82] ident[82,84] whitespace[84,85] left-curly-bracket[85,86] whitespace[86,87] ident[87,92] colon[92,93] whitespace[93,94] function[94,98|94,97] ident[98,110] right-parenthesis[110,111] semicolon[111,112] whitespace[112,113] right-curly-bracket[113,114] at-keyword[114,123|115,123] whitespace[123,124] left-curly-bracket[124,125] whitespace[125,126] right-curly-bracket[126,127] at-keyword[127,145|128,145] whitespace[145,146] left-curly-bracket[146,147] whitespace[147,148] right-curly-bracket[148,149] delim[149,150] ident[150,155] whitespace[155,156] left-curly-bracket[156,157] whitespace[157,158] ident[158,175] colon[175,176] whitespace[176,177] function[177,195|177,194] string[195,201|196,200] right-parenthesis[201,202] semicolon[202,203] whitespace[203,204] right-curly-bracket[204,205] end=205
```

## parses: tree

```
Stylesheet[0,205]
  rules[0]: QualifiedRule[0,51] block[6,51]
    prelude[0]: Colon[0,1] value=":"
    prelude[1]: Ident[1,5] value="root"
    prelude[2]: Whitespace[5,6] value=" "
    declarations[0]: Declaration[8,26] name="--main-color" name[8,20] value[22,26]
      value: Hash[22,26] value="06c" name[23,26]
    declarations[1]: Declaration[28,48] name="--accent-color" name[28,42] value[44,48]
      value: Hash[44,48] value="006" name[45,48]
  rules[1]: QualifiedRule[51,77] block[56,77]
    prelude[0]: Delim[51,52] value="."
    prelude[1]: Ident[52,55] value="foo"
    prelude[2]: Whitespace[55,56] value=" "
    declarations: Declaration[58,74] name="--fg-color" name[58,68] value[70,74]
      value: Ident[70,74] value="blue"
  rules[2]: QualifiedRule[77,114] block[85,114]
    prelude[0]: Hash[77,81] value="foo" id name[78,81]
    prelude[1]: Whitespace[81,82] value=" "
    prelude[2]: Ident[82,84] value="h1"
    prelude[3]: Whitespace[84,85] value=" "
    declarations: Declaration[87,111] name="color" name[87,92] value[94,111]
      value: Function[94,111] name="var" name[94,97]
        value: Ident[98,110] value="--main-color"
  rules[3]: AtRule[114,127] name="--custom" name[115,123] block[124,127]
    prelude: Whitespace[123,124] value=" "
  rules[4]: AtRule[127,149] name="--library1-custom" name[128,145] block[146,149]
    prelude: Whitespace[145,146] value=" "
  rules[5]: QualifiedRule[149,205] block[156,205]
    prelude[0]: Delim[149,150] value="."
    prelude[1]: Ident[150,155] value="class"
    prelude[2]: Whitespace[155,156] value=" "
    declarations: Declaration[158,202] name="--vendor-property" name[158,175] value[177,202]
      value: Function[177,202] name="--vendor-function" name[177,194]
        value: String[195,201] value="test" value[196,200]
```

## prints {"mode":"beautify"}: code

```
:root {
  --main-color: #06c;
  --accent-color: #006;
}
.foo {
  --fg-color: blue;
}
#foo h1 {
  color: var(--main-color);
}
@--custom {
}
@--library1-custom {
}
.class {
  --vendor-property: --vendor-function("test");
}

```

## prints {"mode":"minify"}: code

```
:root{--main-color:#06c;--accent-color:#006}.foo{--fg-color:blue}#foo h1{color:var(--main-color)}@--custom{}@--library1-custom{}.class{--vendor-property:--vendor-function("test")}
```

## prints {"mode":"copy"}: code

```
:root {
--main-color: #06c;
--accent-color: #006;
}.foo {
--fg-color: blue;
}#foo h1 {
color: var(--main-color);
}@--custom {
}@--library1-custom {
}.class {
--vendor-property: --vendor-function("test");
}
```
