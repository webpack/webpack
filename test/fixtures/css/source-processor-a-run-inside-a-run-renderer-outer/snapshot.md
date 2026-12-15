## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,12] colon[12,13] function[13,17|13,16] string[17,87|18,86] right-parenthesis[87,88] right-curly-bracket[88,89] whitespace[89,90] ident[90,91] whitespace[91,92] left-curly-bracket[92,93] whitespace[93,94] ident[94,99] whitespace[99,100] colon[100,101] whitespace[101,102] hash[102,109|103,109]# whitespace[109,110] semicolon[110,111] whitespace[111,112] ident[112,118] whitespace[118,119] colon[119,120] whitespace[120,121] dimension[121,124|121,122|122,124]integer whitespace[124,125] dimension[125,128|125,126|126,128]integer whitespace[128,129] right-curly-bracket[129,130] whitespace[130,131] delim[131,132] ident[132,133] left-curly-bracket[133,134] whitespace[134,135] ident[135,142] whitespace[142,143] colon[143,144] whitespace[144,145] dimension[145,149|145,147|147,149]integer whitespace[149,150] dimension[150,154|150,152|152,154]integer whitespace[154,155] dimension[155,159|155,157|157,159]integer whitespace[159,160] dimension[160,164|160,162|162,164]integer whitespace[164,165] right-curly-bracket[165,166] end=166
```

## parses: tree

```
Stylesheet[0,166]
  rules[0]: QualifiedRule[0,89] block[1,89]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,88] name="background" name[2,12] value[13,88]
      value: Function[13,88] name="url" name[13,16]
        value: String[17,87] value="data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27/%3E" value[18,86]
  rules[1]: QualifiedRule[90,130] block[92,130]
    prelude[0]: Ident[90,91] value="b"
    prelude[1]: Whitespace[91,92] value=" "
    declarations[0]: Declaration[94,110] name="color" name[94,99] value[102,109]
      value: Hash[102,109] value="ffffff" id name[103,109]
    declarations[1]: Declaration[112,129] name="margin" name[112,118] value[121,128]
      value[0]: Dimension[121,124] name="px" value=0 integer name[122,124] value[121,122]
      value[1]: Whitespace[124,125] value=" "
      value[2]: Dimension[125,128] name="px" value=0 integer name[126,128] value[125,126]
  rules[2]: QualifiedRule[131,166] block[133,166]
    prelude[0]: Delim[131,132] value="."
    prelude[1]: Ident[132,133] value="c"
    declarations: Declaration[135,165] name="padding" name[135,142] value[145,164]
      value[0]: Dimension[145,149] name="px" value=10 integer name[147,149] value[145,147]
      value[1]: Whitespace[149,150] value=" "
      value[2]: Dimension[150,154] name="px" value=10 integer name[152,154] value[150,152]
      value[3]: Whitespace[154,155] value=" "
      value[4]: Dimension[155,159] name="px" value=10 integer name[157,159] value[155,157]
      value[5]: Whitespace[159,160] value=" "
      value[6]: Dimension[160,164] name="px" value=10 integer name[162,164] value[160,162]
```

## prints {"mode":"beautify"}: code

```
a {
  background: url(
    "data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27/%3E"
  );
}
b {
  color: #ffffff;
  margin: 0px 0px;
}
.c {
  padding: 10px 10px 10px 10px;
}

```

## prints {"mode":"minify"}: code

```
a{background:url("data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg'/>")}b{color:#fff;margin:0}.c{padding:10px}
```

## prints {"mode":"copy"}: code

```
a{background:url("data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27/%3E")}
b { color : #ffffff ; margin : 0px 0px }
.c{ padding : 10px 10px 10px 10px }
```
