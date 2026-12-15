## tokenizes: tokens

```
ident[0,4] whitespace[4,5] left-curly-bracket[5,6] whitespace[6,7] ident[7,17] colon[17,18] whitespace[18,19] url[19,64|25,61] semicolon[64,65] whitespace[65,66] right-curly-bracket[66,67] ident[67,76] whitespace[76,77] ident[77,81] delim[81,82] ident[82,87] whitespace[87,88] ident[88,92] hash[92,96|93,96]# whitespace[96,97] left-curly-bracket[97,98] whitespace[98,99] ident[99,109] colon[109,110] whitespace[110,111] function[111,115|111,114] string[115,167|116,166] right-parenthesis[167,168] whitespace[168,169] function[169,173|169,172] string[173,211|174,210] right-parenthesis[211,212] semicolon[212,213] whitespace[213,214] right-curly-bracket[214,215] ident[215,218] whitespace[218,219] left-curly-bracket[219,220] whitespace[220,221] ident[221,226] colon[226,227] whitespace[227,228] ident[228,231] semicolon[231,232] whitespace[232,233] ident[233,237] colon[237,238] whitespace[238,239] function[239,257|239,256] string[257,266|258,265] dimension[266,268|266,267|267,268]integer right-parenthesis[268,269] semicolon[269,270] whitespace[270,271] right-curly-bracket[271,272] ident[272,275] whitespace[275,276] left-curly-bracket[276,277] whitespace[277,278] ident[278,283] colon[283,284] whitespace[284,285] ident[285,288] semicolon[288,289] whitespace[289,290] ident[290,294] colon[294,295] whitespace[295,296] function[296,300|296,299] string[300,309|301,308] right-parenthesis[309,310] semicolon[310,311] whitespace[311,312] right-curly-bracket[312,313] ident[313,316] whitespace[316,317] left-curly-bracket[317,318] whitespace[318,319] ident[319,324] colon[324,325] whitespace[325,326] ident[326,329] semicolon[329,330] whitespace[330,331] ident[331,335] colon[335,336] whitespace[336,337] url[337,349|341,348] semicolon[349,350] whitespace[350,351] right-curly-bracket[351,352] end=352
```

## parses: tree

```
Stylesheet[0,352]
  rules[0]: QualifiedRule[0,67] block[5,67]
    prelude[0]: Ident[0,4] value="body"
    prelude[1]: Whitespace[4,5] value=" "
    declarations: Declaration[7,64] name="background" name[7,17] value[19,64]
      value: Url[19,64] value="https://example�.comimage.png" value[25,61]
  rules[1]: QualifiedRule[67,215] block[97,215]
    prelude[0]: Ident[67,76] value="--element"
    prelude[1]: Whitespace[76,77] value=" "
    prelude[2]: Ident[77,81] value="name"
    prelude[3]: Delim[81,82] value="."
    prelude[4]: Ident[82,87] value="class"
    prelude[5]: Whitespace[87,88] value=" "
    prelude[6]: Ident[88,92] value="name"
    prelude[7]: Hash[92,96] value="_id" id name[93,96]
    prelude[8]: Whitespace[96,97] value=" "
    declarations: Declaration[99,212] name="background" name[99,109] value[111,212]
      value[0]: Function[111,168] name="url" name[111,114]
        value: String[115,167] value="https://example.com/some url \"with\" 'spaces'.png" value[116,166]
      value[1]: Whitespace[168,169] value=" "
      value[2]: Function[169,212] name="url" name[169,172]
        value: String[173,211] value="https://example.com/'\"quotes\"'.png" value[174,210]
  rules[2]: QualifiedRule[215,272] block[219,272]
    prelude[0]: Ident[215,218] value="div"
    prelude[1]: Whitespace[218,219] value=" "
    declarations[0]: Declaration[221,231] name="color" name[221,226] value[228,231]
      value: Ident[228,231] value="red"
    declarations[1]: Declaration[233,269] name="a200" name[233,237] value[239,269]
      value: Function[239,269] name="-webkit-image-set" name[239,256]
        value[0]: String[257,266] value="img.png" value[258,265]
        value[1]: Dimension[266,268] name="x" value=1 integer name[267,268] value[266,267]
  rules[3]: QualifiedRule[272,313] block[276,313]
    prelude[0]: Ident[272,275] value="div"
    prelude[1]: Whitespace[275,276] value=" "
    declarations[0]: Declaration[278,288] name="color" name[278,283] value[285,288]
      value: Ident[285,288] value="red"
    declarations[1]: Declaration[290,310] name="a201" name[290,294] value[296,310]
      value: Function[296,310] name="url" name[296,299]
        value: String[300,309] value="img.png" value[301,308]
  rules[4]: QualifiedRule[313,352] block[317,352]
    prelude[0]: Ident[313,316] value="div"
    prelude[1]: Whitespace[316,317] value=" "
    declarations[0]: Declaration[319,329] name="color" name[319,324] value[326,329]
      value: Ident[326,329] value="red"
    declarations[1]: Declaration[331,349] name="a202" name[331,335] value[337,349]
      value: Url[337,349] value="img.png" value[341,348]
```

## prints {"mode":"beautify"}: code

```
body {
  background: url(https://example\2f4a8f.com\image.png);
}
--element name.class name#_id {
  background: url("https://example.com/some url \"with\" 'spaces'.png")
    url("https://example.com/'\"quotes\"'.png");
}
div {
  color: red;
  a200: -webkit-image-set("img.png" 1x);
}
div {
  color: red;
  a201: url("img.png");
}
div {
  color: red;
  a202: url(img.png);
}

```

## prints {"mode":"minify"}: code

```
body{background:url(https://example\2f4a8f.com\image.png)}--element name.class name#_id{background:url("https://example.com/some url \"with\" 'spaces'.png")url('https://example.com/\'"quotes"\'.png')}div{a200:-webkit-image-set("img.png"1x);a201:url(img.png);color:red;a202:url(img.png)}
```

## prints {"mode":"copy"}: code

```
body {
background: url(
	https://example\2f4a8f.com\image.png
	);
}--element name.class name#_id {
background: url("https://example.com/some url \"with\" 'spaces'.png") url('https://example.com/\'"quotes"\'.png');
}div {
color: red;
a200: -webkit-image-set("img.png"1x);
}div {
color: red;
a201: url("img.png");
}div {
color: red;
a202: url(img.png);
}
```
