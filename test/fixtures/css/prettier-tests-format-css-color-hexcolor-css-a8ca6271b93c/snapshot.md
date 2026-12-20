## tokenizes: tokens

```
delim[0,1] ident[1,4] whitespace[4,5] left-curly-bracket[5,6] whitespace[6,11] ident[11,16] colon[16,17] whitespace[17,18] hash[18,22|19,22]# semicolon[22,23] whitespace[23,28] ident[28,36] colon[36,37] whitespace[37,38] hash[38,45|39,45]# semicolon[45,46] whitespace[46,51] ident[51,64] colon[64,65] whitespace[65,66] hash[66,70|67,70] semicolon[70,71] whitespace[71,76] ident[76,86] colon[86,87] whitespace[87,88] hash[88,95|89,95] semicolon[95,96] whitespace[96,101] ident[101,110] colon[110,111] whitespace[111,112] hash[112,119|113,119]# semicolon[119,120] whitespace[120,125] ident[125,130] colon[130,131] whitespace[131,132] hash[132,137|133,137]# semicolon[137,138] whitespace[138,143] ident[143,148] colon[148,149] whitespace[149,150] hash[150,159|151,159]# semicolon[159,160] whitespace[160,161] right-curly-bracket[161,162] whitespace[162,163] end=163
```

## parses: tree

```
Stylesheet[0,163]
  rules: QualifiedRule[0,162] block[5,162]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,4] value="foo"
    prelude[2]: Whitespace[4,5] value=" "
    declarations[0]: Declaration[11,22] name="color" name[11,16] value[18,22]
      value: Hash[18,22] value="AAA" id name[19,22]
    declarations[1]: Declaration[28,45] name="-o-color" name[28,36] value[38,45]
      value: Hash[38,45] value="fabcd3" id name[39,45]
    declarations[2]: Declaration[51,70] name="-webkit-color" name[51,64] value[66,70]
      value: Hash[66,70] value="873" name[67,70]
    declarations[3]: Declaration[76,95] name="-moz-color" name[76,86] value[88,95]
      value: Hash[88,95] value="6bcdef" name[89,95]
    declarations[4]: Declaration[101,119] name="-ms-color" name[101,110] value[112,119]
      value: Hash[112,119] value="AAbbCC" id name[113,119]
    declarations[5]: Declaration[125,137] name="color" name[125,130] value[132,137]
      value: Hash[132,137] value="F09F" id name[133,137]
    declarations[6]: Declaration[143,159] name="color" name[143,148] value[150,159]
      value: Hash[150,159] value="FF0099FF" id name[151,159]
```

## prints {"mode":"beautify"}: code

```
.foo {
  color: #aaa;
  -o-color: #fabcd3;
  -webkit-color: #873;
  -moz-color: #6bcdef;
  -ms-color: #aabbcc;
  color: #f09f;
  color: #ff0099ff;
}

```

## prints {"mode":"minify"}: code

```
.foo{-o-color:#fabcd3;-webkit-color:#873;-moz-color:#6bcdef;-ms-color:#abc;color:#f09}
```

## prints {"mode":"copy"}: code

```
.foo {
    color: #AAA;
    -o-color: #fabcd3;
    -webkit-color: #873;
    -moz-color: #6bcdef;
    -ms-color: #AAbbCC;
    color: #F09F;
    color: #FF0099FF;
}

```
