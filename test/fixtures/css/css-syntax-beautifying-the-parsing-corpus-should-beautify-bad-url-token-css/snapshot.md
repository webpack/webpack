## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,20] colon[20,21] whitespace[21,22] bad-url[22,46] semicolon[46,47] whitespace[47,48] right-curly-bracket[48,49] ident[49,52] whitespace[52,53] left-curly-bracket[53,54] whitespace[54,55] ident[55,65] colon[65,66] whitespace[66,67] warning[80,81]:invalid-escape bad-url[67,84] semicolon[84,85] whitespace[85,86] right-curly-bracket[86,87] ident[87,88] whitespace[88,89] left-curly-bracket[89,90] whitespace[90,91] ident[91,101] colon[101,102] whitespace[102,103] bad-url[103,114] semicolon[114,115] whitespace[115,116] right-curly-bracket[116,117] ident[117,120] whitespace[120,121] left-curly-bracket[121,122] whitespace[122,123] ident[123,133] colon[133,134] whitespace[134,135] warning[144,145]:unexpected-character-in-url bad-url[135,150] semicolon[150,151] whitespace[151,152] ident[152,157] colon[157,158] whitespace[158,159] ident[159,162] semicolon[162,163] whitespace[163,164] right-curly-bracket[164,165] ident[165,168] whitespace[168,169] left-curly-bracket[169,170] whitespace[170,171] ident[171,181] colon[181,182] whitespace[182,183] bad-url[183,199] semicolon[199,200] whitespace[200,201] ident[201,206] colon[206,207] whitespace[207,208] ident[208,211] semicolon[211,212] whitespace[212,213] right-curly-bracket[213,214] ident[214,215] colon[215,216] colon[216,217] ident[217,223] whitespace[223,224] left-curly-bracket[224,225] whitespace[225,226] ident[226,233] colon[233,234] whitespace[234,235] warning[239,240]:newline-in-string bad-string[235,239|236,239] whitespace[239,241] ident[241,242] warning[244,245]:newline-in-string bad-string[242,244|243,244] whitespace[244,245] semicolon[245,246] whitespace[246,247] right-curly-bracket[247,248] end=248
```

## parses: tree

```
Stylesheet[0,248]
  rules[0]: QualifiedRule[0,49] block[2,49]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,46] name="background-image" name[4,20] value[22,46]
      value: BadUrl[22,46] value="url(   ./image.jpg  a  )"
  rules[1]: QualifiedRule[49,87] block[53,87]
    prelude[0]: Ident[49,52] value="div"
    prelude[1]: Whitespace[52,53] value=" "
    declarations: Declaration[55,84] name="background" name[55,65] value[67,84]
      value: BadUrl[67,84] value="url(image.png\n\t)"
  rules[2]: QualifiedRule[87,117] block[89,117]
    prelude[0]: Ident[87,88] value="a"
    prelude[1]: Whitespace[88,89] value=" "
    declarations: Declaration[91,114] name="background" name[91,101] value[103,114]
      value: BadUrl[103,114] value="url(te st)"
  rules[3]: QualifiedRule[117,165] block[121,165]
    prelude[0]: Ident[117,120] value="div"
    prelude[1]: Whitespace[120,121] value=" "
    declarations[0]: Declaration[123,150] name="background" name[123,133] value[135,150]
      value: BadUrl[135,150] value="url(image(.png)"
    declarations[1]: Declaration[152,162] name="color" name[152,157] value[159,162]
      value: Ident[159,162] value="red"
  rules[4]: QualifiedRule[165,214] block[169,214]
    prelude[0]: Ident[165,168] value="div"
    prelude[1]: Whitespace[168,169] value=" "
    declarations[0]: Declaration[171,199] name="background" name[171,181] value[183,199]
      value: BadUrl[183,199] value="url(image.\n\tpng)"
    declarations[1]: Declaration[201,211] name="color" name[201,206] value[208,211]
      value: Ident[208,211] value="red"
  rules[5]: QualifiedRule[214,248] block[224,248]
    prelude[0]: Ident[214,215] value="p"
    prelude[1]: Colon[215,216] value=":"
    prelude[2]: Colon[216,217] value=":"
    prelude[3]: Ident[217,223] value="before"
    prelude[4]: Whitespace[223,224] value=" "
    declarations: Declaration[226,245] name="content" name[226,233] value[235,244]
      value[0]: BadString[235,239] value="\"tes" value[236,239]
      value[1]: Whitespace[239,241] value="\n "
      value[2]: Ident[241,242] value="t"
      value[3]: BadString[242,244] value="\";" value[243,244]
```

## parses: errors

```
warning[80,81]:invalid-escape warning[144,145]:unexpected-character-in-url warning[239,240]:newline-in-string warning[244,245]:newline-in-string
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
}div {
background: url(image.png\
	);
}a {
background: \url(te st);
}div {
background: url(image(.png);
color: red;
}div {
background: url(image.
	png);
color: red;
}p::before {
content: "tes
 t";
;
}
```
