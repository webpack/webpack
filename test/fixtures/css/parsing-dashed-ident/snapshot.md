## tokenizes: tokens

```
colon[0,1] ident[1,5] whitespace[5,6] left-curly-bracket[6,7] whitespace[7,9] ident[9,21] colon[21,22] whitespace[22,23] hash[23,27|24,27] semicolon[27,28] whitespace[28,30] ident[30,44] colon[44,45] whitespace[45,46] hash[46,50|47,50] semicolon[50,51] whitespace[51,52] right-curly-bracket[52,53] whitespace[53,55] delim[55,56] ident[56,59] whitespace[59,60] left-curly-bracket[60,61] whitespace[61,63] ident[63,73] colon[73,74] whitespace[74,75] ident[75,79] semicolon[79,80] whitespace[80,81] right-curly-bracket[81,82] whitespace[82,84] hash[84,88|85,88]# whitespace[88,89] ident[89,91] whitespace[91,92] left-curly-bracket[92,93] whitespace[93,95] ident[95,100] colon[100,101] whitespace[101,102] function[102,106|102,105] ident[106,118] right-parenthesis[118,119] semicolon[119,120] whitespace[120,121] right-curly-bracket[121,122] whitespace[122,124] at-keyword[124,133|125,133] whitespace[133,134] left-curly-bracket[134,135] right-curly-bracket[135,136] whitespace[136,137] at-keyword[137,155|138,155] whitespace[155,156] left-curly-bracket[156,157] right-curly-bracket[157,158] whitespace[158,160] delim[160,161] ident[161,166] whitespace[166,167] left-curly-bracket[167,168] whitespace[168,170] ident[170,187] colon[187,188] whitespace[188,189] function[189,207|189,206] string[207,213|208,212] right-parenthesis[213,214] semicolon[214,215] whitespace[215,216] right-curly-bracket[216,217] whitespace[217,218] end=218
```

## parses: tree

```
Stylesheet[0,218]
  rules[0]: QualifiedRule[0,53] block[6,53]
    prelude[0]: Colon[0,1] value=":"
    prelude[1]: Ident[1,5] value="root"
    prelude[2]: Whitespace[5,6] value=" "
    declarations[0]: Declaration[9,27] name="--main-color" name[9,21] value[23,27]
      value: Hash[23,27] value="06c" name[24,27]
    declarations[1]: Declaration[30,50] name="--accent-color" name[30,44] value[46,50]
      value: Hash[46,50] value="006" name[47,50]
  rules[1]: QualifiedRule[55,82] block[60,82]
    prelude[0]: Delim[55,56] value="."
    prelude[1]: Ident[56,59] value="foo"
    prelude[2]: Whitespace[59,60] value=" "
    declarations: Declaration[63,79] name="--fg-color" name[63,73] value[75,79]
      value: Ident[75,79] value="blue"
  rules[2]: QualifiedRule[84,122] block[92,122]
    prelude[0]: Hash[84,88] value="foo" id name[85,88]
    prelude[1]: Whitespace[88,89] value=" "
    prelude[2]: Ident[89,91] value="h1"
    prelude[3]: Whitespace[91,92] value=" "
    declarations: Declaration[95,119] name="color" name[95,100] value[102,119]
      value: Function[102,119] name="var" name[102,105]
        value: Ident[106,118] value="--main-color"
  rules[3]: AtRule[124,136] name="--custom" name[125,133] block[134,136]
    prelude: Whitespace[133,134] value=" "
  rules[4]: AtRule[137,158] name="--library1-custom" name[138,155] block[156,158]
    prelude: Whitespace[155,156] value=" "
  rules[5]: QualifiedRule[160,217] block[167,217]
    prelude[0]: Delim[160,161] value="."
    prelude[1]: Ident[161,166] value="class"
    prelude[2]: Whitespace[166,167] value=" "
    declarations: Declaration[170,214] name="--vendor-property" name[170,187] value[189,214]
      value: Function[189,214] name="--vendor-function" name[189,206]
        value: String[207,213] value="test" value[208,212]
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
}

.foo {
	--fg-color: blue;
}

#foo h1 {
	color: var(--main-color);
}

@--custom {}
@--library1-custom {}

.class {
	--vendor-property: --vendor-function("test");
}

```
