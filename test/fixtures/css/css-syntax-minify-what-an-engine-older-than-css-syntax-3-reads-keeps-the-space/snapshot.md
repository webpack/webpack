## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,8] colon[8,9] dimension[9,13|9,11|11,13]number whitespace[13,14] number[14,15]integer whitespace[15,16] dimension[16,20|16,18|18,20]number whitespace[20,21] dimension[21,25|21,23|23,25]number semicolon[25,26] ident[26,38] colon[38,39] dimension[39,42|39,40|40,42]integer right-curly-bracket[42,43] ident[43,44] left-curly-bracket[44,45] ident[45,51] colon[51,52] number[52,53]integer whitespace[53,54] dimension[54,58|54,56|56,58]integer semicolon[58,59] ident[59,66] colon[66,67] function[67,72|67,71] dimension[72,75|72,73|73,75]integer whitespace[75,76] delim[76,77] whitespace[77,78] dimension[78,81|78,79|79,81]integer right-parenthesis[81,82] whitespace[82,83] number[83,84]integer semicolon[84,85] ident[85,95] colon[95,96] url[96,106|100,105] whitespace[106,107] ident[107,116] semicolon[116,117] ident[117,124] colon[124,125] string[125,128|126,127] whitespace[128,129] function[129,137|129,136] ident[137,138] right-parenthesis[138,139] whitespace[139,140] string[140,143|141,142] semicolon[143,144] ident[144,148] colon[148,149] dimension[149,153|149,151|151,153]integer delim[153,154] number[154,157]number whitespace[157,158] ident[158,159] semicolon[159,160] ident[160,169] colon[169,170] ident[170,174] semicolon[174,175] ident[175,180] colon[180,181] dimension[181,186|181,184|184,186]number semicolon[186,187] ident[187,190] colon[190,191] ident[191,192] right-parenthesis[192,193] ident[193,194] right-curly-bracket[194,195] end=195
```

## parses: tree

```
Stylesheet[0,195]
  rules[0]: QualifiedRule[0,43] block[1,43]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,25] name="margin" name[2,8] value[9,25]
      value[0]: Dimension[9,13] name="em" value=0.2 name[11,13] value[9,11]
      value[1]: Whitespace[13,14] value=" "
      value[2]: Number[14,15] value=0 integer value[14,15]
      value[3]: Whitespace[15,16] value=" "
      value[4]: Dimension[16,20] name="em" value=0.2 name[18,20] value[16,18]
      value[5]: Whitespace[20,21] value=" "
      value[6]: Dimension[21,25] name="em" value=0.4 name[23,25] value[21,23]
    declarations[1]: Declaration[26,42] name="margin-right" name[26,38] value[39,42]
      value: Dimension[39,42] name="em" value=2 integer name[40,42] value[39,40]
  rules[1]: QualifiedRule[43,195] block[44,195]
    prelude: Ident[43,44] value="b"
    declarations[0]: Declaration[45,58] name="margin" name[45,51] value[52,58]
      value[0]: Number[52,53] value=0 integer value[52,53]
      value[1]: Whitespace[53,54] value=" "
      value[2]: Dimension[54,58] name="px" value=-2 integer name[56,58] value[54,56]
    declarations[1]: Declaration[59,84] name="padding" name[59,66] value[67,84]
      value[0]: Function[67,82] name="calc" name[67,71]
        value[0]: Dimension[72,75] name="px" value=1 integer name[73,75] value[72,73]
        value[1]: Whitespace[75,76] value=" "
        value[2]: Delim[76,77] value="+"
        value[3]: Whitespace[77,78] value=" "
        value[4]: Dimension[78,81] name="em" value=1 integer name[79,81] value[78,79]
      value[1]: Whitespace[82,83] value=" "
      value[2]: Number[83,84] value=0 integer value[83,84]
    declarations[2]: Declaration[85,116] name="background" name[85,95] value[96,116]
      value[0]: Url[96,106] value="x.png" value[100,105]
      value[1]: Whitespace[106,107] value=" "
      value[2]: Ident[107,116] value="no-repeat"
    declarations[3]: Declaration[117,143] name="content" name[117,124] value[125,143]
      value[0]: String[125,128] value="(" value[126,127]
      value[1]: Whitespace[128,129] value=" "
      value[2]: Function[129,139] name="counter" name[129,136]
        value: Ident[137,138] value="x"
      value[3]: Whitespace[139,140] value=" "
      value[4]: String[140,143] value=")" value[141,142]
    declarations[4]: Declaration[144,159] name="font" name[144,148] value[149,159]
      value[0]: Dimension[149,153] name="px" value=12 integer name[151,153] value[149,151]
      value[1]: Delim[153,154] value="/"
      value[2]: Number[154,157] value=1.5 value[154,157]
      value[3]: Whitespace[157,158] value=" "
      value[4]: Ident[158,159] value="a"
    declarations[5]: Declaration[160,174] name="grid-area" name[160,169] value[170,174]
      value: Ident[170,174] value="h1-2"
    declarations[6]: Declaration[175,186] name="width" name[175,180] value[181,186]
      value: Dimension[181,186] name="px" value=1.5 name[184,186] value[181,184]
    declarations[7]: Declaration[187,194] name="--x" name[187,190] value[191,194]
      value[0]: Ident[191,192] value="a"
      value[1]: RightParenthesis[192,193] value=")"
      value[2]: Ident[193,194] value="b"
```

## prints {"mode":"beautify"}: code

```
a {
  margin: 0.2em 0 0.2em 0.4em;
  margin-right: 2em;
}
b {
  margin: 0 -2px;
  padding: calc(1px + 1em) 0;
  background: url(x.png) no-repeat;
  content: "(" counter(x) ")";
  font: 12px/1.5 a;
  grid-area: h1-2;
  width: 1.5px;
  --x: a)b;
}

```

## prints {"mode":"minify"}: code

```
a{margin:.2em 2em.2em.4em}b{content:"("counter(x)")";--x:a)b;background:url(x.png)no-repeat;grid-area:h1-2;width:1.5px;margin:0-2px;padding:calc(1px + 1em)0;font:12px/1.5 a}
```

## prints {"mode":"minify","environment":{"browsers":["ie 11"]}}: code

```
a{margin:.2em 2em .2em .4em}b{content:"(" counter(x) ")";--x:a)b;background:url(x.png) no-repeat;grid-area:h1-2;width:1.5px;margin:0 -2px;padding:calc(1px + 1em) 0;font:12px/1.5 a}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 140"]}}: code

```
a{margin:.2em 2em.2em.4em}b{content:"("counter(x)")";--x:a)b;background:url(x.png)no-repeat;grid-area:h1-2;width:1.5px;margin:0-2px;padding:calc(1px + 1em)0;font:12px/1.5 a}
```

## prints {"mode":"copy"}: code

```
a{margin:.2em 0 .2em .4em;margin-right:2em}b{margin:0 -2px;padding:calc(1px + 1em) 0;background:url(x.png) no-repeat;content:"(" counter(x) ")";font:12px/1.5 a;grid-area:h1-2;width:1.5px;--x:a)b}
```
