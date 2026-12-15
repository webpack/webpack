## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,8] colon[8,9] ident[9,15] colon[15,16] ident[16,32] delim[32,33] ident[33,42] delim[42,43] function[43,60|43,59] ident[60,63] delim[63,64] string[64,95|65,94] comma[95,96] ident[96,108] delim[108,109] string[109,116|110,115] right-parenthesis[116,117] right-curly-bracket[117,118] end=118
```

## parses: tree

```
Stylesheet[0,118]
  rules: QualifiedRule[0,118] block[1,118]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,117] name="filter" name[2,8] value[9,117]
      value[0]: Ident[9,15] value="progid"
      value[1]: Colon[15,16] value=":"
      value[2]: Ident[16,32] value="DXImageTransform"
      value[3]: Delim[32,33] value="."
      value[4]: Ident[33,42] value="Microsoft"
      value[5]: Delim[42,43] value="."
      value[6]: Function[43,117] name="AlphaImageLoader" name[43,59]
        value[0]: Ident[60,63] value="src"
        value[1]: Delim[63,64] value="="
        value[2]: String[64,95] value="images/transparent-border.png" value[65,94]
        value[3]: Comma[95,96] value=","
        value[4]: Ident[96,108] value="sizingMethod"
        value[5]: Delim[108,109] value="="
        value[6]: String[109,116] value="scale" value[110,115]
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
a{filter:progid:DXImageTransform.Microsoft.AlphaImageLoader(src='images/transparent-border.png',sizingMethod='scale')}
```
