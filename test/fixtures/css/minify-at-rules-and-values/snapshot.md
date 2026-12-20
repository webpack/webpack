## tokenizes: tokens

```
comment[0,69|2,67|0,2]/* whitespace[69,70] at-keyword[70,79|71,79] whitespace[79,80] function[80,84|80,83] string[84,101|85,100] right-parenthesis[101,102] whitespace[102,103] left-curly-bracket[103,104] whitespace[104,106] delim[106,107] ident[107,108] whitespace[108,109] left-curly-bracket[109,110] whitespace[110,111] ident[111,116] colon[116,117] whitespace[117,118] ident[118,121] whitespace[121,122] right-curly-bracket[122,123] whitespace[123,124] right-curly-bracket[124,125] whitespace[125,126] at-keyword[126,135|127,135] whitespace[135,136] function[136,140|136,139] string[140,157|141,156] right-parenthesis[157,158] whitespace[158,159] left-curly-bracket[159,160] whitespace[160,162] delim[162,163] ident[163,164] whitespace[164,165] left-curly-bracket[165,166] whitespace[166,167] ident[167,172] colon[172,173] whitespace[173,174] ident[174,178] whitespace[178,179] right-curly-bracket[179,180] whitespace[180,181] right-curly-bracket[181,182] whitespace[182,183] at-keyword[183,197|184,197] whitespace[197,198] function[198,209|198,208] right-parenthesis[209,210] whitespace[210,211] left-curly-bracket[211,212] whitespace[212,214] delim[214,215] ident[215,216] whitespace[216,217] left-curly-bracket[217,218] whitespace[218,219] ident[219,224] colon[224,225] whitespace[225,226] ident[226,231] whitespace[231,232] right-curly-bracket[232,233] whitespace[233,234] right-curly-bracket[234,235] whitespace[235,237] comment[237,295|239,293|237,239]/* whitespace[295,296] delim[296,297] ident[297,298] whitespace[298,299] left-curly-bracket[299,300] whitespace[300,301] ident[301,312] colon[312,313] whitespace[313,314] ident[314,321] whitespace[321,322] right-curly-bracket[322,323] whitespace[323,324] delim[324,325] ident[325,326] whitespace[326,327] left-curly-bracket[327,328] whitespace[328,329] ident[329,342] colon[342,343] whitespace[343,344] ident[344,351] whitespace[351,352] right-curly-bracket[352,353] whitespace[353,355] comment[355,429|357,427|355,357]/* whitespace[429,430] delim[430,431] ident[431,432] whitespace[432,433] left-curly-bracket[433,434] whitespace[434,435] ident[435,445] colon[445,446] whitespace[446,447] function[447,473|447,472] ident[473,476] whitespace[476,477] percentage[477,479|477,478]integer comma[479,480] whitespace[480,481] ident[481,485] whitespace[485,486] percentage[486,490|486,489]integer right-parenthesis[490,491] whitespace[491,492] right-curly-bracket[492,493] whitespace[493,494] delim[494,495] ident[495,496] whitespace[496,497] left-curly-bracket[497,498] whitespace[498,499] ident[499,509] colon[509,510] whitespace[510,511] function[511,522|511,521] url[522,532|526,531] whitespace[532,533] percentage[533,536|533,535]integer comma[536,537] whitespace[537,538] url[538,548|542,547] right-parenthesis[548,549] whitespace[549,550] right-curly-bracket[550,551] whitespace[551,552] end=552
```

## parses: tree

```
Stylesheet[69,552]
  rules[0]: AtRule[70,125] name="document" name[71,79] block[103,125]
    prelude[0]: Whitespace[79,80] value=" "
    prelude[1]: Function[80,102] name="url" name[80,83]
      value: String[84,101] value="https://a.test/" value[85,100]
    prelude[2]: Whitespace[102,103] value=" "
    rules: QualifiedRule[106,123] block[109,123]
      prelude[0]: Delim[106,107] value="."
      prelude[1]: Ident[107,108] value="a"
      prelude[2]: Whitespace[108,109] value=" "
      declarations: Declaration[111,122] name="color" name[111,116] value[118,121]
        value: Ident[118,121] value="red"
  rules[1]: AtRule[126,182] name="document" name[127,135] block[159,182]
    prelude[0]: Whitespace[135,136] value=" "
    prelude[1]: Function[136,158] name="url" name[136,139]
      value: String[140,157] value="https://a.test/" value[141,156]
    prelude[2]: Whitespace[158,159] value=" "
    rules: QualifiedRule[162,180] block[165,180]
      prelude[0]: Delim[162,163] value="."
      prelude[1]: Ident[163,164] value="b"
      prelude[2]: Whitespace[164,165] value=" "
      declarations: Declaration[167,179] name="color" name[167,172] value[174,178]
        value: Ident[174,178] value="blue"
  rules[2]: AtRule[183,235] name="-moz-document" name[184,197] block[211,235]
    prelude[0]: Whitespace[197,198] value=" "
    prelude[1]: Function[198,210] name="url-prefix" name[198,208]
    prelude[2]: Whitespace[210,211] value=" "
    rules: QualifiedRule[214,233] block[217,233]
      prelude[0]: Delim[214,215] value="."
      prelude[1]: Ident[215,216] value="c"
      prelude[2]: Whitespace[216,217] value=" "
      declarations: Declaration[219,232] name="color" name[219,224] value[226,231]
        value: Ident[226,231] value="green"
  rules[3]: QualifiedRule[296,323] block[299,323]
    prelude[0]: Delim[296,297] value="."
    prelude[1]: Ident[297,298] value="d"
    prelude[2]: Whitespace[298,299] value=" "
    declarations: Declaration[301,322] name="mask-border" name[301,312] value[314,321]
      value: Ident[314,321] value="initial"
  rules[4]: QualifiedRule[324,353] block[327,353]
    prelude[0]: Delim[324,325] value="."
    prelude[1]: Ident[325,326] value="e"
    prelude[2]: Whitespace[326,327] value=" "
    declarations: Declaration[329,352] name="text-emphasis" name[329,342] value[344,351]
      value: Ident[344,351] value="initial"
  rules[5]: QualifiedRule[430,493] block[433,493]
    prelude[0]: Delim[430,431] value="."
    prelude[1]: Ident[431,432] value="f"
    prelude[2]: Whitespace[432,433] value=" "
    declarations: Declaration[435,492] name="background" name[435,445] value[447,491]
      value: Function[447,491] name="repeating-radial-gradient" name[447,472]
        value[0]: Ident[473,476] value="red"
        value[1]: Whitespace[476,477] value=" "
        value[2]: Percentage[477,479] value=0 integer value[477,478]
        value[3]: Comma[479,480] value=","
        value[4]: Whitespace[480,481] value=" "
        value[5]: Ident[481,485] value="blue"
        value[6]: Whitespace[485,486] value=" "
        value[7]: Percentage[486,490] value=100 integer value[486,489]
  rules[6]: QualifiedRule[494,551] block[497,551]
    prelude[0]: Delim[494,495] value="."
    prelude[1]: Ident[495,496] value="g"
    prelude[2]: Whitespace[496,497] value=" "
    declarations: Declaration[499,550] name="background" name[499,509] value[511,549]
      value: Function[511,549] name="cross-fade" name[511,521]
        value[0]: Url[522,532] value="a.png" value[526,531]
        value[1]: Whitespace[532,533] value=" "
        value[2]: Percentage[533,536] value=50 integer value[533,535]
        value[3]: Comma[536,537] value=","
        value[4]: Whitespace[537,538] value=" "
        value[5]: Url[538,548] value="b.png" value[542,547]
```

## prints {"mode":"beautify"}: code

```
/* The two at-rules that carry a vendor spelling and still gather. */
@document url("https://a.test/") {
  .a {
    color: red;
  }
}
@document url("https://a.test/") {
  .b {
    color: blue;
  }
}
@-moz-document url-prefix() {
  .c {
    color: green;
  }
}

/* Shorthands whose initial keyword is the whole value. */
.d {
  mask-border: initial;
}
.e {
  text-emphasis: initial;
}

/* The gradient and image functions the tables name but nothing spells. */
.f {
  background: repeating-radial-gradient(red 0%, blue 100%);
}
.g {
  background: cross-fade(url(a.png) 50%, url(b.png));
}

```

## prints {"mode":"minify"}: code

```
@document url(https://a.test/){.a{color:red}.b{color:blue}}@-moz-document url-prefix(){.c{color:green}}.d{mask-border:initial}.e{text-emphasis:initial}.f{background:repeating-radial-gradient(red 0%,blue)}.g{background:cross-fade(url(a.png) 50%,url(b.png))}
```

## prints {"mode":"copy"}: code

```
/* The two at-rules that carry a vendor spelling and still gather. */
@document url("https://a.test/") {
	.a { color: red }
}
@document url("https://a.test/") {
	.b { color: blue }
}
@-moz-document url-prefix() {
	.c { color: green }
}

/* Shorthands whose initial keyword is the whole value. */
.d { mask-border: initial }
.e { text-emphasis: initial }

/* The gradient and image functions the tables name but nothing spells. */
.f { background: repeating-radial-gradient(red 0%, blue 100%) }
.g { background: cross-fade(url(a.png) 50%, url(b.png)) }

```
