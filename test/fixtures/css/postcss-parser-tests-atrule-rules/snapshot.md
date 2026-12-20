## tokenizes: tokens

```
at-keyword[0,9|1,9] whitespace[9,10] left-parenthesis[10,11] ident[11,25] colon[25,26] whitespace[26,27] ident[27,31] right-parenthesis[31,32] whitespace[32,33] left-curly-bracket[33,34] whitespace[34,39] at-keyword[39,56|40,56] whitespace[56,57] ident[57,61] whitespace[61,62] left-curly-bracket[62,63] whitespace[63,72] ident[72,76] whitespace[76,77] left-curly-bracket[77,78] whitespace[78,91] ident[91,96] colon[96,97] whitespace[97,98] ident[98,103] semicolon[103,104] whitespace[104,113] right-curly-bracket[113,114] whitespace[114,123] ident[123,125] whitespace[125,126] left-curly-bracket[126,127] whitespace[127,140] ident[140,145] colon[145,146] whitespace[146,147] ident[147,152] whitespace[152,161] right-curly-bracket[161,162] whitespace[162,167] right-curly-bracket[167,168] whitespace[168,169] right-curly-bracket[169,170] whitespace[170,172] at-keyword[172,180|173,180] whitespace[180,181] function[181,190|181,189] colon[190,191] ident[191,204] right-parenthesis[204,205] whitespace[205,206] left-curly-bracket[206,207] whitespace[207,210] ident[210,211] colon[211,212] ident[212,225] whitespace[225,226] left-curly-bracket[226,227] whitespace[227,232] ident[232,242] colon[242,243] whitespace[243,244] ident[244,250] semicolon[250,251] whitespace[251,254] right-curly-bracket[254,255] whitespace[255,256] right-curly-bracket[256,257] whitespace[257,258] end=258
```

## parses: tree

```
Stylesheet[0,258]
  rules[0]: AtRule[0,170] name="supports" name[1,9] block[33,170]
    prelude[0]: Whitespace[9,10] value=" "
    prelude[1]: SimpleBlock[10,32] value="("
      value[0]: Ident[11,25] value="animation-name"
      value[1]: Colon[25,26] value=":"
      value[2]: Whitespace[26,27] value=" "
      value[3]: Ident[27,31] value="test"
    prelude[2]: Whitespace[32,33] value=" "
    rules: AtRule[39,168] name="-custom-keyframe" name[40,56] block[62,168]
      prelude[0]: Whitespace[56,57] value=" "
      prelude[1]: Ident[57,61] value="anim"
      prelude[2]: Whitespace[61,62] value=" "
      rules[0]: QualifiedRule[72,114] block[77,114]
        prelude[0]: Ident[72,76] value="from"
        prelude[1]: Whitespace[76,77] value=" "
        declarations: Declaration[91,103] name="color" name[91,96] value[98,103]
          value: Ident[98,103] value="black"
      rules[1]: QualifiedRule[123,162] block[126,162]
        prelude[0]: Ident[123,125] value="to"
        prelude[1]: Whitespace[125,126] value=" "
        declarations: Declaration[140,161] name="color" name[140,145] value[147,152]
          value: Ident[147,152] value="white"
  rules[1]: AtRule[172,257] name="support" name[173,180] block[206,257]
    prelude[0]: Whitespace[180,181] value=" "
    prelude[1]: Function[181,205] name="selector" name[181,189]
      value[0]: Colon[190,191] value=":"
      value[1]: Ident[191,204] value="focus-visible"
    prelude[2]: Whitespace[205,206] value=" "
    rules: QualifiedRule[210,255] block[226,255]
      prelude[0]: Ident[210,211] value="a"
      prelude[1]: Colon[211,212] value=":"
      prelude[2]: Ident[212,225] value="focus-visible"
      prelude[3]: Whitespace[225,226] value=" "
      declarations: Declaration[232,250] name="background" name[232,242] value[244,250]
        value: Ident[244,250] value="yellow"
```

## prints {"mode":"beautify"}: code

```
@supports (animation-name: test) {
  @-custom-keyframe anim {
    from {
      color: black;
    }
    to {
      color: white;
    }
  }
}

@support selector(:focus-visible) {
  a:focus-visible {
    background: yellow;
  }
}

```

## prints {"mode":"minify"}: code

```
@supports(animation-name:test){@-custom-keyframe anim{from{color:#000}to{color:#fff}}}@support selector(:focus-visible){a:focus-visible{background:#ff0}}
```

## prints {"mode":"copy"}: code

```
@supports (animation-name: test) {
    @-custom-keyframe anim {
        from {
            color: black;
        }
        to {
            color: white
        }
    }
}

@support selector(:focus-visible) {
  a:focus-visible {
    background: yellow;
  }
}

```
