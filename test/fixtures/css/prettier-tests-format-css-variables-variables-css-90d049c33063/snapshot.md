## tokenizes: tokens

```
delim[0,1] ident[1,4] whitespace[4,5] left-curly-bracket[5,6] whitespace[6,11] ident[11,17] colon[17,18] whitespace[18,19] dimension[19,23|19,21|21,23]integer semicolon[23,24] whitespace[24,29] ident[29,34] colon[34,35] whitespace[35,36] function[36,40|36,39] ident[40,46] right-parenthesis[46,47] semicolon[47,48] whitespace[48,53] ident[53,58] colon[58,59] whitespace[59,60] function[60,64|60,63] ident[64,72] comma[72,73] whitespace[73,74] ident[74,89] comma[89,90] whitespace[90,91] ident[91,95] right-parenthesis[95,96] semicolon[96,97] whitespace[97,102] ident[102,107] colon[107,108] whitespace[108,109] function[109,114|109,113] function[114,118|114,117] ident[118,124] right-parenthesis[124,125] whitespace[125,126] delim[126,127] whitespace[127,128] dimension[128,131|128,129|129,131]integer right-parenthesis[131,132] semicolon[132,133] whitespace[133,134] right-curly-bracket[134,135] whitespace[135,137] at-keyword[137,146|138,146] whitespace[146,147] left-parenthesis[147,148] ident[148,153] colon[153,154] whitespace[154,155] ident[155,160] right-parenthesis[160,161] whitespace[161,162] left-curly-bracket[162,163] whitespace[163,168] ident[168,172] whitespace[172,173] left-curly-bracket[173,174] whitespace[174,183] ident[183,188] colon[188,189] whitespace[189,190] function[190,194|190,193] ident[194,203] right-parenthesis[203,204] semicolon[204,205] whitespace[205,210] right-curly-bracket[210,211] whitespace[211,212] right-curly-bracket[212,213] whitespace[213,214] end=214
```

## parses: tree

```
Stylesheet[0,214]
  rules[0]: QualifiedRule[0,135] block[5,135]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,4] value="foo"
    prelude[2]: Whitespace[4,5] value=" "
    declarations[0]: Declaration[11,23] name="--prop" name[11,17] value[19,23]
      value: Dimension[19,23] name="px" value=10 integer name[21,23] value[19,21]
    declarations[1]: Declaration[29,47] name="prop1" name[29,34] value[36,47]
      value: Function[36,47] name="var" name[36,39]
        value: Ident[40,46] value="--prop"
    declarations[2]: Declaration[53,96] name="prop2" name[53,58] value[60,96]
      value: Function[60,96] name="var" name[60,63]
        value[0]: Ident[64,72] value="--my-var"
        value[1]: Comma[72,73] value=","
        value[2]: Whitespace[73,74] value=" "
        value[3]: Ident[74,89] value="--my-background"
        value[4]: Comma[89,90] value=","
        value[5]: Whitespace[90,91] value=" "
        value[6]: Ident[91,95] value="pink"
    declarations[3]: Declaration[102,132] name="prop3" name[102,107] value[109,132]
      value: Function[109,132] name="calc" name[109,113]
        value[0]: Function[114,125] name="var" name[114,117]
          value: Ident[118,124] value="--prop"
        value[1]: Whitespace[125,126] value=" "
        value[2]: Delim[126,127] value="*"
        value[3]: Whitespace[127,128] value=" "
        value[4]: Dimension[128,131] name="px" value=1 integer name[129,131] value[128,129]
  rules[1]: AtRule[137,213] name="supports" name[138,146] block[162,213]
    prelude[0]: Whitespace[146,147] value=" "
    prelude[1]: SimpleBlock[147,161] value="("
      value[0]: Ident[148,153] value="--foo"
      value[1]: Colon[153,154] value=":"
      value[2]: Whitespace[154,155] value=" "
      value[3]: Ident[155,160] value="green"
    prelude[2]: Whitespace[161,162] value=" "
    rules: QualifiedRule[168,211] block[173,211]
      prelude[0]: Ident[168,172] value="body"
      prelude[1]: Whitespace[172,173] value=" "
      declarations: Declaration[183,204] name="color" name[183,188] value[190,204]
        value: Function[190,204] name="var" name[190,193]
          value: Ident[194,203] value="--varName"
```

## prints {"mode":"beautify"}: code

```
.foo {
  --prop: 10px;
  prop1: var(--prop);
  prop2: var(--my-var, --my-background, pink);
  prop3: calc(var(--prop) * 1px);
}

@supports (--foo: green) {
  body {
    color: var(--varName);
  }
}

```

## prints {"mode":"minify"}: code

```
.foo{--prop:10px;prop1:var(--prop);prop2:var(--my-var,--my-background,pink);prop3:calc(var(--prop)*1px)}@supports(--foo:green){body{color:var(--varName)}}
```

## prints {"mode":"copy"}: code

```
.foo {
    --prop: 10px;
    prop1: var(--prop);
    prop2: var(--my-var, --my-background, pink);
    prop3: calc(var(--prop) * 1px);
}

@supports (--foo: green) {
    body {
        color: var(--varName);
    }
}

```
