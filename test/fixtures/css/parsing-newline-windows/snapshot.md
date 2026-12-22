## tokenizes: tokens

```
ident[0,1] colon[1,2] colon[2,3] ident[3,9] whitespace[9,10] left-curly-bracket[10,11] whitespace[11,13] ident[13,20] colon[20,21] whitespace[21,22] string[22,54|23,53] semicolon[54,55] whitespace[55,57] ident[57,62] colon[62,63] whitespace[63,64] hash[64,71|65,71] semicolon[71,72] whitespace[72,74] ident[74,77] colon[77,78] whitespace[78,79] ident[79,87] whitespace[87,88] ident[88,89] semicolon[89,90] whitespace[90,92] ident[92,96] colon[96,97] whitespace[97,98] function[98,102|98,101] whitespace[102,106] string[106,117|107,116] whitespace[117,121] right-parenthesis[121,122] semicolon[122,123] whitespace[123,125] ident[125,129] colon[129,130] whitespace[130,131] url[131,154|140,149] semicolon[154,155] whitespace[155,157] ident[157,161] colon[161,162] whitespace[162,163] function[163,167|163,166] whitespace[167,170] string[170,172|171,171] whitespace[172,175] right-parenthesis[175,176] semicolon[176,177] whitespace[177,179] ident[179,183] colon[183,184] whitespace[184,185] function[185,189|185,188] whitespace[189,192] string[192,194|193,193] whitespace[194,197] right-parenthesis[197,198] semicolon[198,199] whitespace[199,200] right-curly-bracket[200,201] whitespace[201,202] end=202
```

## parses: tree

```
Stylesheet[0,202]
  rules: QualifiedRule[0,201] block[10,201]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Colon[1,2] value=":"
    prelude[2]: Colon[2,3] value=":"
    prelude[3]: Ident[3,9] value="before"
    prelude[4]: Whitespace[9,10] value=" "
    declarations[0]: Declaration[13,54] name="content" name[13,20] value[22,54]
      value: String[22,54] value="A really long awesome string" value[23,53]
    declarations[1]: Declaration[57,71] name="color" name[57,62] value[64,71]
      value: Hash[64,71] value="00ff00" name[65,71]
    declarations[2]: Declaration[74,89] name="a24" name[74,77] value[79,89]
      value[0]: Ident[79,87] value="�"
      value[1]: Whitespace[87,88] value="\t"
      value[2]: Ident[88,89] value="B"
    declarations[3]: Declaration[92,122] name="test" name[92,96] value[98,122]
      value: Function[98,122] name="url" name[98,101]
        value[0]: Whitespace[102,106] value="\n\n\n\t"
        value[1]: String[106,117] value="./img.png" value[107,116]
        value[2]: Whitespace[117,121] value="\n\n\n\t"
    declarations[4]: Declaration[125,154] name="test" name[125,129] value[131,154]
      value: Url[131,154] value="./img.png" value[140,149]
    declarations[5]: Declaration[157,176] name="test" name[157,161] value[163,176]
      value: Function[163,176] name="url" name[163,166]
        value[0]: Whitespace[167,170] value="   "
        value[1]: String[170,172] value[171,171]
        value[2]: Whitespace[172,175] value="   "
    declarations[6]: Declaration[179,198] name="test" name[179,183] value[185,198]
      value: Function[185,198] name="url" name[185,188]
        value[0]: Whitespace[189,192] value="   "
        value[1]: String[192,194] value[193,193]
        value[2]: Whitespace[194,197] value="   "
```

## prints {"mode":"beautify"}: code

```
a::before {
  content: "A really long \
awesome string";
  color: #00ff00;
  a24: \123456
 B;
  test: url("./img.png");
  test: url(./img.png);
  test: url("");
  test: url("");
}

```

## prints {"mode":"minify"}: code

```
a:before{content:"A really long \
awesome string";color:#0f0;a24:\123456  B;test:url(./img.png);test:url()}
```

## prints {"mode":"copy"}: code

```
a::before {
	content: "A really long \
awesome string";
	color: #00ff00;
	a24: \123456
	B;
	test: url(


	"./img.png"


	);
	test: url(


	 ./img.png


	);
	test: url(   ""   );
	test: url(   ''   );
}

```
