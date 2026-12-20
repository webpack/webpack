## tokenizes: tokens

```
delim[0,1] ident[1,5] left-curly-bracket[5,6] ident[6,12] colon[12,13] ident[13,19] colon[19,20] ident[20,36] delim[36,37] ident[37,46] delim[46,47] function[47,64|47,63] ident[64,67] delim[67,68] string[68,99|69,98] comma[99,100] ident[100,112] delim[112,113] string[113,120|114,119] right-parenthesis[120,121] semicolon[121,122] ident[122,127] colon[127,128] ident[128,131] right-curly-bracket[131,132] end=132
```

## parses: tree

```
Stylesheet[0,132]
  rules: QualifiedRule[0,132] block[5,132]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,5] value="test"
    declarations[0]: Declaration[6,121] name="filter" name[6,12] value[13,121]
      value[0]: Ident[13,19] value="progid"
      value[1]: Colon[19,20] value=":"
      value[2]: Ident[20,36] value="DXImageTransform"
      value[3]: Delim[36,37] value="."
      value[4]: Ident[37,46] value="Microsoft"
      value[5]: Delim[46,47] value="."
      value[6]: Function[47,121] name="AlphaImageLoader" name[47,63]
        value[0]: Ident[64,67] value="src"
        value[1]: Delim[67,68] value="="
        value[2]: String[68,99] value="images/transparent-border.png" value[69,98]
        value[3]: Comma[99,100] value=","
        value[4]: Ident[100,112] value="sizingMethod"
        value[5]: Delim[112,113] value="="
        value[6]: String[113,120] value="scale" value[114,119]
    declarations[1]: Declaration[122,131] name="color" name[122,127] value[128,131]
      value: Ident[128,131] value="red"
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
.test{filter:progid:DXImageTransform.Microsoft.AlphaImageLoader(src='images/transparent-border.png',sizingMethod='scale');color:red}
```
