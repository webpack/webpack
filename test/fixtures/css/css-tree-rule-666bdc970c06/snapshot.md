## tokenizes: tokens

```
delim[0,1] ident[1,5] whitespace[5,6] left-curly-bracket[6,7] whitespace[7,12] ident[12,18] colon[18,19] ident[19,25] colon[25,26] ident[26,42] delim[42,43] ident[43,52] delim[52,53] function[53,70|53,69] ident[70,73] delim[73,74] string[74,105|75,104] comma[105,106] ident[106,118] delim[118,119] string[119,126|120,125] right-parenthesis[126,127] semicolon[127,128] whitespace[128,133] ident[133,138] colon[138,139] ident[139,142] whitespace[142,143] right-curly-bracket[143,144] end=144
```

## parses: tree

```
Stylesheet[0,144]
  rules: QualifiedRule[0,144] block[6,144]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,5] value="test"
    prelude[2]: Whitespace[5,6] value=" "
    declarations[0]: Declaration[12,127] name="filter" name[12,18] value[19,127]
      value[0]: Ident[19,25] value="progid"
      value[1]: Colon[25,26] value=":"
      value[2]: Ident[26,42] value="DXImageTransform"
      value[3]: Delim[42,43] value="."
      value[4]: Ident[43,52] value="Microsoft"
      value[5]: Delim[52,53] value="."
      value[6]: Function[53,127] name="AlphaImageLoader" name[53,69]
        value[0]: Ident[70,73] value="src"
        value[1]: Delim[73,74] value="="
        value[2]: String[74,105] value="images/transparent-border.png" value[75,104]
        value[3]: Comma[105,106] value=","
        value[4]: Ident[106,118] value="sizingMethod"
        value[5]: Delim[118,119] value="="
        value[6]: String[119,126] value="scale" value[120,125]
    declarations[1]: Declaration[133,143] name="color" name[133,138] value[139,142]
      value: Ident[139,142] value="red"
```

## prints {"mode":"beautify"}: code

```
.test {
  filter: progid:DXImageTransform.Microsoft.AlphaImageLoader(src='images/transparent-border.png',sizingMethod='scale');
  color: red;
}

```

## prints {"mode":"minify"}: code

```
.test{filter:progid:DXImageTransform.Microsoft.AlphaImageLoader(src="images/transparent-border.png",sizingMethod="scale");color:red}
```

## prints {"mode":"copy"}: code

```
.test {
    filter:progid:DXImageTransform.Microsoft.AlphaImageLoader(src='images/transparent-border.png',sizingMethod='scale');
    color:red
}
```
