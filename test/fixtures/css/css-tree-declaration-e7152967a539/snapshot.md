## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,8] whitespace[8,10] colon[10,11] whitespace[11,13] ident[13,19] colon[19,20] ident[20,36] delim[36,37] ident[37,46] delim[46,47] function[47,64|47,63] ident[64,67] delim[67,68] string[68,99|69,98] comma[99,100] ident[100,112] delim[112,113] string[113,120|114,119] right-parenthesis[120,121] right-curly-bracket[121,122] end=122
```

## parses: tree

```
Stylesheet[0,122]
  rules: QualifiedRule[0,122] block[1,122]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,121] name="filter" name[2,8] value[13,121]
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
```

## prints {"mode":"beautify"}: code

```
a {
  filter: progid:DXImageTransform.Microsoft.AlphaImageLoader(src='images/transparent-border.png',sizingMethod='scale');
}

```

## prints {"mode":"minify"}: code

```
a{filter:progid:DXImageTransform.Microsoft.AlphaImageLoader(src="images/transparent-border.png",sizingMethod="scale")}
```

## prints {"mode":"copy"}: code

```
a{filter  :  progid:DXImageTransform.Microsoft.AlphaImageLoader(src='images/transparent-border.png',sizingMethod='scale')}
```
