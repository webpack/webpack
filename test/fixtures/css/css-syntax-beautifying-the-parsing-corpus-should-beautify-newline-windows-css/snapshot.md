## tokenizes: tokens

```
ident[0,1] colon[1,2] colon[2,3] ident[3,9] whitespace[9,10] left-curly-bracket[10,11] whitespace[11,12] ident[12,19] colon[19,20] whitespace[20,21] string[21,53|22,52] semicolon[53,54] whitespace[54,55] ident[55,60] colon[60,61] whitespace[61,62] hash[62,69|63,69] semicolon[69,70] whitespace[70,71] ident[71,74] colon[74,75] whitespace[75,76] ident[76,84] whitespace[84,85] ident[85,86] semicolon[86,87] whitespace[87,88] ident[88,92] colon[92,93] whitespace[93,94] function[94,98|94,97] string[98,109|99,108] right-parenthesis[109,110] semicolon[110,111] whitespace[111,112] ident[112,116] colon[116,117] whitespace[117,118] url[118,141|127,136] semicolon[141,142] whitespace[142,143] ident[143,147] colon[147,148] whitespace[148,149] function[149,153|149,152] string[153,155|154,154] right-parenthesis[155,156] semicolon[156,157] whitespace[157,158] ident[158,162] colon[162,163] whitespace[163,164] function[164,168|164,167] string[168,170|169,169] right-parenthesis[170,171] semicolon[171,172] whitespace[172,173] right-curly-bracket[173,174] end=174
```

## parses: tree

```
Stylesheet[0,174]
  rules: QualifiedRule[0,174] block[10,174]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Colon[1,2] value=":"
    prelude[2]: Colon[2,3] value=":"
    prelude[3]: Ident[3,9] value="before"
    prelude[4]: Whitespace[9,10] value=" "
    declarations[0]: Declaration[12,53] name="content" name[12,19] value[21,53]
      value: String[21,53] value="A really long awesome string" value[22,52]
    declarations[1]: Declaration[55,69] name="color" name[55,60] value[62,69]
      value: Hash[62,69] value="00ff00" name[63,69]
    declarations[2]: Declaration[71,86] name="a24" name[71,74] value[76,86]
      value[0]: Ident[76,84] value="�"
      value[1]: Whitespace[84,85] value=" "
      value[2]: Ident[85,86] value="B"
    declarations[3]: Declaration[88,110] name="test" name[88,92] value[94,110]
      value: Function[94,110] name="url" name[94,97]
        value: String[98,109] value="./img.png" value[99,108]
    declarations[4]: Declaration[112,141] name="test" name[112,116] value[118,141]
      value: Url[118,141] value="./img.png" value[127,136]
    declarations[5]: Declaration[143,156] name="test" name[143,147] value[149,156]
      value: Function[149,156] name="url" name[149,152]
        value: String[153,155] value[154,154]
    declarations[6]: Declaration[158,171] name="test" name[158,162] value[164,171]
      value: Function[164,171] name="url" name[164,167]
        value: String[168,170] value[169,169]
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
  test: url(


	 ./img.png


	);
  test: url("");
  test: url('');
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
test: url("./img.png");
test: url(


	 ./img.png


	);
test: url("");
test: url('');
}
```
