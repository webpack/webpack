## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,8] colon[8,9] ident[9,15] colon[15,16] ident[16,32] delim[32,33] ident[33,42] delim[42,43] function[43,60|43,59] ident[60,63] delim[63,64] string[64,95|65,94] comma[95,96] ident[96,108] delim[108,109] string[109,116|110,115] right-parenthesis[116,117] whitespace[117,125] ident[125,131] colon[131,132] ident[132,148] delim[148,149] ident[149,158] delim[158,159] function[159,176|159,175] ident[176,179] delim[179,180] string[180,190|181,189] comma[190,191] ident[191,203] delim[203,204] string[204,215|205,214] right-parenthesis[215,216] right-curly-bracket[216,217] end=217
```

## parses: tree

```
Stylesheet[0,217]
  rules: QualifiedRule[0,217] block[1,217]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,216] name="filter" name[2,8] value[9,216]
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
      value[7]: Whitespace[117,125] value="\n       "
      value[8]: Ident[125,131] value="progid"
      value[9]: Colon[131,132] value=":"
      value[10]: Ident[132,148] value="DXImageTransform"
      value[11]: Delim[148,149] value="."
      value[12]: Ident[149,158] value="Microsoft"
      value[13]: Delim[158,159] value="."
      value[14]: Function[159,216] name="AlphaImageLoader" name[159,175]
        value[0]: Ident[176,179] value="src"
        value[1]: Delim[179,180] value="="
        value[2]: String[180,190] value="test.png" value[181,189]
        value[3]: Comma[190,191] value=","
        value[4]: Ident[191,203] value="sizingMethod"
        value[5]: Delim[203,204] value="="
        value[6]: String[204,215] value="something" value[205,214]
```

## prints {"mode":"beautify"}: code

```
a {
  filter: progid:DXImageTransform.Microsoft.AlphaImageLoader(src='images/transparent-border.png',sizingMethod='scale') progid:DXImageTransform.Microsoft.AlphaImageLoader(src='test.png',sizingMethod='something');
}

```

## prints {"mode":"minify"}: code

```
a{filter:progid:DXImageTransform.Microsoft.AlphaImageLoader(src="images/transparent-border.png",sizingMethod="scale")progid:DXImageTransform.Microsoft.AlphaImageLoader(src="test.png",sizingMethod="something")}
```

## prints {"mode":"copy"}: code

```
a{filter:progid:DXImageTransform.Microsoft.AlphaImageLoader(src='images/transparent-border.png',sizingMethod='scale')
       progid:DXImageTransform.Microsoft.AlphaImageLoader(src='test.png',sizingMethod='something')}
```
