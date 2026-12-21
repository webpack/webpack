## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,5] ident[5,21] colon[21,22] whitespace[22,23] bad-url[23,47] semicolon[47,48] whitespace[48,49] right-curly-bracket[49,50] whitespace[50,52] ident[52,55] whitespace[55,56] left-curly-bracket[56,57] whitespace[57,59] ident[59,69] colon[69,70] whitespace[70,71] warning[84,85]:invalid-escape bad-url[71,88] semicolon[88,89] whitespace[89,90] right-curly-bracket[90,91] whitespace[91,93] ident[93,94] whitespace[94,95] left-curly-bracket[95,96] whitespace[96,98] ident[98,108] colon[108,109] whitespace[109,110] bad-url[110,121] semicolon[121,122] whitespace[122,123] right-curly-bracket[123,124] whitespace[124,126] ident[126,129] whitespace[129,130] left-curly-bracket[130,131] whitespace[131,133] ident[133,143] colon[143,144] whitespace[144,145] warning[154,155]:unexpected-character-in-url bad-url[145,160] semicolon[160,161] whitespace[161,163] ident[163,168] colon[168,169] whitespace[169,170] ident[170,173] semicolon[173,174] whitespace[174,175] right-curly-bracket[175,176] whitespace[176,178] ident[178,181] whitespace[181,182] left-curly-bracket[182,183] whitespace[183,185] ident[185,195] colon[195,196] whitespace[196,197] bad-url[197,213] semicolon[213,214] whitespace[214,216] ident[216,221] colon[221,222] whitespace[222,223] ident[223,226] semicolon[226,227] whitespace[227,228] right-curly-bracket[228,229] whitespace[229,231] ident[231,232] colon[232,233] colon[233,234] ident[234,240] whitespace[240,241] left-curly-bracket[241,242] whitespace[242,244] ident[244,251] colon[251,252] whitespace[252,253] warning[257,258]:newline-in-string bad-string[253,257|254,257] whitespace[257,259] ident[259,260] warning[262,263]:newline-in-string bad-string[260,262|261,262] whitespace[262,263] right-curly-bracket[263,264] whitespace[264,265] end=265
```

## parses: tree

```
Stylesheet[0,265]
  rules[0]: QualifiedRule[0,50] block[2,50]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[5,47] name="background-image" name[5,21] value[23,47]
      value: BadUrl[23,47] value="url(   ./image.jpg  a  )"
  rules[1]: QualifiedRule[52,91] block[56,91]
    prelude[0]: Ident[52,55] value="div"
    prelude[1]: Whitespace[55,56] value=" "
    declarations: Declaration[59,88] name="background" name[59,69] value[71,88]
      value: BadUrl[71,88] value="url(image.png\n\t)"
  rules[2]: QualifiedRule[93,124] block[95,124]
    prelude[0]: Ident[93,94] value="a"
    prelude[1]: Whitespace[94,95] value=" "
    declarations: Declaration[98,121] name="background" name[98,108] value[110,121]
      value: BadUrl[110,121] value="url(te st)"
  rules[3]: QualifiedRule[126,176] block[130,176]
    prelude[0]: Ident[126,129] value="div"
    prelude[1]: Whitespace[129,130] value=" "
    declarations[0]: Declaration[133,160] name="background" name[133,143] value[145,160]
      value: BadUrl[145,160] value="url(image(.png)"
    declarations[1]: Declaration[163,173] name="color" name[163,168] value[170,173]
      value: Ident[170,173] value="red"
  rules[4]: QualifiedRule[178,229] block[182,229]
    prelude[0]: Ident[178,181] value="div"
    prelude[1]: Whitespace[181,182] value=" "
    declarations[0]: Declaration[185,213] name="background" name[185,195] value[197,213]
      value: BadUrl[197,213] value="url(image.\n\tpng)"
    declarations[1]: Declaration[216,226] name="color" name[216,221] value[223,226]
      value: Ident[223,226] value="red"
  rules[5]: QualifiedRule[231,264] block[241,264]
    prelude[0]: Ident[231,232] value="p"
    prelude[1]: Colon[232,233] value=":"
    prelude[2]: Colon[233,234] value=":"
    prelude[3]: Ident[234,240] value="before"
    prelude[4]: Whitespace[240,241] value=" "
    declarations: Declaration[244,263] name="content" name[244,251] value[253,262]
      value[0]: BadString[253,257] value="\"tes" value[254,257]
      value[1]: Whitespace[257,259] value="\n\t"
      value[2]: Ident[259,260] value="t"
      value[3]: BadString[260,262] value="\";" value[261,262]
```

## parses: errors

```
warning[84,85]:invalid-escape warning[154,155]:unexpected-character-in-url warning[257,258]:newline-in-string warning[262,263]:newline-in-string
```

## prints {"mode":"beautify"}: code

```
a {
  background-image: url(   ./image.jpg  a  );
}

div {
  background: url(image.png\
	);
}

a {
  background: \url(te st);
}

div {
  background: url(image(.png);
  color: red;
}

div {
  background: url(image.
	png);
  color: red;
}

p::before {
  content: "tes
 t";
;
}

```

## prints {"mode":"minify"}: code

```
a{background-image:url(   ./image.jpg  a  )}div{background:url(image.png\
	)}a{background:\url(te st)}div{background:url(image(.png)}div{color:red;background:url(image.
	png)}p:before{content:"tes
t";
}
```

## prints {"mode":"copy"}: code

```
a {
	background-image: url(   ./image.jpg  a  );
}

div {
	background: url(image.png\
	);
}

a {
	background: \url(te st);
}

div {
	background: url(image(.png);
	color: red;
}

div {
	background: url(image.
	png);
	color: red;
}

p::before {
	content: "tes
	t";
}

```
