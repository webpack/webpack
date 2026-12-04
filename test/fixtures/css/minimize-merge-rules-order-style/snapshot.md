## tokenizes: tokens

```
comment[0,126|2,124|0,2]/* whitespace[126,127] delim[127,128] ident[128,133] comma[133,134] whitespace[134,135] delim[135,136] ident[136,141] whitespace[141,142] left-curly-bracket[142,143] whitespace[143,144] ident[144,152] colon[152,153] whitespace[153,154] ident[154,162] semicolon[162,163] whitespace[163,164] ident[164,171] colon[171,172] whitespace[172,173] ident[173,178] whitespace[178,179] right-curly-bracket[179,180] whitespace[180,181] delim[181,182] ident[182,187] comma[187,188] whitespace[188,189] delim[189,190] ident[190,195] whitespace[195,196] left-curly-bracket[196,197] whitespace[197,198] ident[198,207] colon[207,208] whitespace[208,209] function[209,215|209,214] number[215,218]number right-parenthesis[218,219] whitespace[219,220] right-curly-bracket[220,221] whitespace[221,222] delim[222,223] ident[223,228] whitespace[228,229] left-curly-bracket[229,230] whitespace[230,231] ident[231,240] colon[240,241] whitespace[241,242] function[242,248|242,247] number[248,249]integer right-parenthesis[249,250] whitespace[250,251] right-curly-bracket[251,252] whitespace[252,253] end=253
```

## parses: tree

```
Stylesheet[126,253]
  rules[0]: QualifiedRule[127,180] block[142,180]
    prelude[0]: Delim[127,128] value="."
    prelude[1]: Ident[128,133] value="t03-a"
    prelude[2]: Comma[133,134] value=","
    prelude[3]: Whitespace[134,135] value=" "
    prelude[4]: Delim[135,136] value="."
    prelude[5]: Ident[136,141] value="t03-b"
    prelude[6]: Whitespace[141,142] value=" "
    declarations[0]: Declaration[144,162] name="position" name[144,152] value[154,162]
      value: Ident[154,162] value="absolute"
    declarations[1]: Declaration[164,179] name="display" name[164,171] value[173,178]
      value: Ident[173,178] value="block"
  rules[1]: QualifiedRule[181,221] block[196,221]
    prelude[0]: Delim[181,182] value="."
    prelude[1]: Ident[182,187] value="t03-a"
    prelude[2]: Comma[187,188] value=","
    prelude[3]: Whitespace[188,189] value=" "
    prelude[4]: Delim[189,190] value="."
    prelude[5]: Ident[190,195] value="t03-b"
    prelude[6]: Whitespace[195,196] value=" "
    declarations: Declaration[198,220] name="transform" name[198,207] value[209,219]
      value: Function[209,219] name="scale" name[209,214]
        value: Number[215,218] value=0.6 value[215,218]
  rules[2]: QualifiedRule[222,252] block[229,252]
    prelude[0]: Delim[222,223] value="."
    prelude[1]: Ident[223,228] value="t03-b"
    prelude[2]: Whitespace[228,229] value=" "
    declarations: Declaration[231,251] name="transform" name[231,240] value[242,250]
      value: Function[242,250] name="scale" name[242,247]
        value: Number[248,249] value=1 integer value[248,249]
```

## prints {"mode":"minify"}: code

```
.t03-a,.t03-b{display:block;position:absolute;transform:scale(.6)}.t03-b{transform:scale(1)}
```

## prints {"print":"cssMinify","environment":{"browsers":["and_chr 156","and_ff 159","and_qq 14.9","and_uc 15.5","android 156","chrome 156","chrome 155","chrome 154","chrome 153","chrome 152","chrome 151","chrome 150","chrome 109","edge 155","edge 154","edge 153","edge 152","firefox 159","firefox 158","firefox 156","firefox 155","firefox 153","ios_saf 27.0","ios_saf 26.6","ios_saf 26.5","ios_saf 18.5-18.7","kaios 3.0-3.1","kaios 2.5","op_mini all","op_mob 80","opera 135","opera 134","safari 27","safari 26.6","samsung 30","samsung 29"],"vendorPrefixes":true},"svg":false,"extractComments":false}: code

```
.t03-a,.t03-b{display:block;position:absolute;transform:scale(.6)}.t03-b{transform:scale(1)}
── map
{"version":3,"file":"index.css","sources":["index.css"],"sourcesContent":["/* A pair over two blocks with a third rule overriding one of them: joining the\n   pair moves what the third stands beside. */\n.t03-a, .t03-b { position: absolute; display: block }\n.t03-a, .t03-b { transform: scale(0.6) }\n.t03-b { transform: scale(1) }\n"],"names":[],"mappings":"AAEA,kEAEA"}
```
