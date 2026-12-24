## tokenizes: tokens

```
delim[0,1] ident[1,6] comma[6,7] delim[7,8] ident[8,13] comma[13,14] delim[14,15] ident[15,19] comma[19,20] delim[20,21] ident[21,30] comma[30,31] delim[31,32] ident[32,36] comma[36,37] hash[37,47|38,47]# left-curly-bracket[47,48] whitespace[48,50] ident[50,60] colon[60,61] url[61,83|65,82] semicolon[83,84] whitespace[84,86] ident[86,89] colon[89,90] function[90,94|90,93] string[94,107|95,106] right-parenthesis[107,108] comma[108,109] url[109,123|114,121] comma[123,124] url[124,156|128,155] semicolon[156,157] whitespace[157,158] right-curly-bracket[158,159] whitespace[159,160] end=160
```

## parses: tree

```
Stylesheet[0,160]
  rules: QualifiedRule[0,159] block[47,159]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,6] value="a\tb"
    prelude[2]: Comma[6,7] value=","
    prelude[3]: Delim[7,8] value="."
    prelude[4]: Ident[8,13] value="1a"
    prelude[5]: Comma[13,14] value=","
    prelude[6]: Delim[14,15] value="."
    prelude[7]: Ident[15,19] value="-1a"
    prelude[8]: Comma[19,20] value=","
    prelude[9]: Delim[20,21] value="."
    prelude[10]: Ident[21,30] value="1-start"
    prelude[11]: Comma[30,31] value=","
    prelude[12]: Delim[31,32] value="."
    prelude[13]: Ident[32,36] value="--x"
    prelude[14]: Comma[36,37] value=","
    prelude[15]: Hash[37,47] value="1f" id name[38,47]
    declarations[0]: Declaration[50,83] name="background" name[50,60] value[61,83]
      value: Url[61,83] value="./images/a.png" value[65,82]
    declarations[1]: Declaration[86,156] name="src" name[86,89] value[90,156]
      value[0]: Function[90,108] name="url" name[90,93]
        value: String[94,107] value="./a%21b.png" value[95,106]
      value[1]: Comma[108,109] value=","
      value[2]: Url[109,123] value="img.png" value[114,121]
      value[3]: Comma[123,124] value=","
      value[4]: Url[124,156] value="data:image/png;base64,AA%2F" value[128,155]
```

## prints {"mode":"beautify"}: code

```
.a\9 b,
.\31 a,
.\-1a,
.\31-start,
.\--x,
#\000031 f {
  background: url(./im\61 ges/a.png);
  src: url("./a%21b.png"), url(img.png), url(data:image/png;base64,AA%2F);
}

```

## prints {"mode":"minify"}: code

```
#\000031f,.\--x,.\-1a,.\31 a,.\31-start,.a\9 b{background:url(./im\61 ges/a.png);src:url(./a%21b.png),url(img.png),url(data:image/png;base64,AA/)}
```

## prints {"mode":"copy"}: code

```
.a\9 b,.\31 a,.\-1a,.\31-start,.\--x,#\000031 f{
	background:url(./im\61 ges/a.png);
	src:url("./a%21b.png"),url( img.png	),url(data:image/png;base64,AA%2F);
}

```
