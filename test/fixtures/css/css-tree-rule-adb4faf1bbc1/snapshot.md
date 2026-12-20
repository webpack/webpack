## tokenizes: tokens

```
delim[0,1] ident[1,5] whitespace[5,6] left-curly-bracket[6,7] whitespace[7,12] ident[12,17] colon[17,18] ident[18,21] semicolon[21,22] whitespace[22,27] ident[27,33] colon[33,34] ident[34,40] colon[40,41] ident[41,57] delim[57,58] ident[58,67] delim[67,68] function[68,85|68,84] ident[85,88] delim[88,89] string[89,120|90,119] comma[120,121] ident[121,133] delim[133,134] string[134,141|135,140] right-parenthesis[141,142] whitespace[142,154] ident[154,160] colon[160,161] ident[161,177] delim[177,178] ident[178,187] delim[187,188] function[188,205|188,204] ident[205,208] delim[208,209] string[209,219|210,218] comma[219,220] ident[220,232] delim[232,233] string[233,239|234,238] right-parenthesis[239,240] whitespace[240,241] right-curly-bracket[241,242] end=242
```

## parses: tree

```
Stylesheet[0,242]
  rules: QualifiedRule[0,242] block[6,242]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,5] value="test"
    prelude[2]: Whitespace[5,6] value=" "
    declarations[0]: Declaration[12,21] name="color" name[12,17] value[18,21]
      value: Ident[18,21] value="red"
    declarations[1]: Declaration[27,241] name="filter" name[27,33] value[34,240]
      value[0]: Ident[34,40] value="progid"
      value[1]: Colon[40,41] value=":"
      value[2]: Ident[41,57] value="DXImageTransform"
      value[3]: Delim[57,58] value="."
      value[4]: Ident[58,67] value="Microsoft"
      value[5]: Delim[67,68] value="."
      value[6]: Function[68,142] name="AlphaImageLoader" name[68,84]
        value[0]: Ident[85,88] value="src"
        value[1]: Delim[88,89] value="="
        value[2]: String[89,120] value="images/transparent-border.png" value[90,119]
        value[3]: Comma[120,121] value=","
        value[4]: Ident[121,133] value="sizingMethod"
        value[5]: Delim[133,134] value="="
        value[6]: String[134,141] value="scale" value[135,140]
      value[7]: Whitespace[142,154] value="\n           "
      value[8]: Ident[154,160] value="progid"
      value[9]: Colon[160,161] value=":"
      value[10]: Ident[161,177] value="DXImageTransform"
      value[11]: Delim[177,178] value="."
      value[12]: Ident[178,187] value="Microsoft"
      value[13]: Delim[187,188] value="."
      value[14]: Function[188,240] name="AlphaImageLoader" name[188,204]
        value[0]: Ident[205,208] value="src"
        value[1]: Delim[208,209] value="="
        value[2]: String[209,219] value="test.png" value[210,218]
        value[3]: Comma[219,220] value=","
        value[4]: Ident[220,232] value="sizingMethod"
        value[5]: Delim[232,233] value="="
        value[6]: String[233,239] value="test" value[234,238]
```

## prints {"mode":"beautify"}: code

```
.test {
  color: red;
  filter: progid:DXImageTransform.Microsoft.AlphaImageLoader(src='images/transparent-border.png',sizingMethod='scale') progid:DXImageTransform.Microsoft.AlphaImageLoader(src='test.png',sizingMethod='test');
}

```

## prints {"mode":"minify"}: code

```
.test{color:red;filter:progid:DXImageTransform.Microsoft.AlphaImageLoader(src="images/transparent-border.png",sizingMethod="scale")progid:DXImageTransform.Microsoft.AlphaImageLoader(src="test.png",sizingMethod="test")}
```

## prints {"mode":"copy"}: code

```
.test {
    color:red;
    filter:progid:DXImageTransform.Microsoft.AlphaImageLoader(src='images/transparent-border.png',sizingMethod='scale')
           progid:DXImageTransform.Microsoft.AlphaImageLoader(src='test.png',sizingMethod='test')
}
```
