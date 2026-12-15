## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,8] colon[8,9] ident[9,15] colon[15,16] ident[16,32] delim[32,33] ident[33,42] delim[42,43] function[43,60|43,59] ident[60,63] delim[63,64] string[64,95|65,94] comma[95,96] ident[96,108] delim[108,109] string[109,116|110,115] right-parenthesis[116,117] whitespace[117,118] ident[118,124] colon[124,125] ident[125,141] delim[141,142] ident[142,151] delim[151,152] function[152,169|152,168] ident[169,172] delim[172,173] string[173,183|174,182] comma[183,184] ident[184,196] delim[196,197] string[197,208|198,207] right-parenthesis[208,209] right-curly-bracket[209,210] end=210
```

## parses: tree

```
Stylesheet[0,210]
  rules: QualifiedRule[0,210] block[1,210]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,209] name="filter" name[2,8] value[9,209]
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
      value[7]: Whitespace[117,118] value=" "
      value[8]: Ident[118,124] value="progid"
      value[9]: Colon[124,125] value=":"
      value[10]: Ident[125,141] value="DXImageTransform"
      value[11]: Delim[141,142] value="."
      value[12]: Ident[142,151] value="Microsoft"
      value[13]: Delim[151,152] value="."
      value[14]: Function[152,209] name="AlphaImageLoader" name[152,168]
        value[0]: Ident[169,172] value="src"
        value[1]: Delim[172,173] value="="
        value[2]: String[173,183] value="test.png" value[174,182]
        value[3]: Comma[183,184] value=","
        value[4]: Ident[184,196] value="sizingMethod"
        value[5]: Delim[196,197] value="="
        value[6]: String[197,208] value="something" value[198,207]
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
a{filter:progid:DXImageTransform.Microsoft.AlphaImageLoader(src='images/transparent-border.png',sizingMethod='scale') progid:DXImageTransform.Microsoft.AlphaImageLoader(src='test.png',sizingMethod='something')}
```
