## tokenizes: tokens

```
delim[0,1] ident[1,5] left-curly-bracket[5,6] ident[6,11] colon[11,12] ident[12,15] semicolon[15,16] ident[16,22] colon[22,23] ident[23,29] colon[29,30] ident[30,46] delim[46,47] ident[47,56] delim[56,57] function[57,74|57,73] ident[74,77] delim[77,78] string[78,109|79,108] comma[109,110] ident[110,122] delim[122,123] string[123,130|124,129] right-parenthesis[130,131] whitespace[131,132] ident[132,138] colon[138,139] ident[139,155] delim[155,156] ident[156,165] delim[165,166] function[166,183|166,182] ident[183,186] delim[186,187] string[187,197|188,196] comma[197,198] ident[198,210] delim[210,211] string[211,217|212,216] right-parenthesis[217,218] right-curly-bracket[218,219] end=219
```

## parses: tree

```
Stylesheet[0,219]
  rules: QualifiedRule[0,219] block[5,219]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,5] value="test"
    declarations[0]: Declaration[6,15] name="color" name[6,11] value[12,15]
      value: Ident[12,15] value="red"
    declarations[1]: Declaration[16,218] name="filter" name[16,22] value[23,218]
      value[0]: Ident[23,29] value="progid"
      value[1]: Colon[29,30] value=":"
      value[2]: Ident[30,46] value="DXImageTransform"
      value[3]: Delim[46,47] value="."
      value[4]: Ident[47,56] value="Microsoft"
      value[5]: Delim[56,57] value="."
      value[6]: Function[57,131] name="AlphaImageLoader" name[57,73]
        value[0]: Ident[74,77] value="src"
        value[1]: Delim[77,78] value="="
        value[2]: String[78,109] value="images/transparent-border.png" value[79,108]
        value[3]: Comma[109,110] value=","
        value[4]: Ident[110,122] value="sizingMethod"
        value[5]: Delim[122,123] value="="
        value[6]: String[123,130] value="scale" value[124,129]
      value[7]: Whitespace[131,132] value=" "
      value[8]: Ident[132,138] value="progid"
      value[9]: Colon[138,139] value=":"
      value[10]: Ident[139,155] value="DXImageTransform"
      value[11]: Delim[155,156] value="."
      value[12]: Ident[156,165] value="Microsoft"
      value[13]: Delim[165,166] value="."
      value[14]: Function[166,218] name="AlphaImageLoader" name[166,182]
        value[0]: Ident[183,186] value="src"
        value[1]: Delim[186,187] value="="
        value[2]: String[187,197] value="test.png" value[188,196]
        value[3]: Comma[197,198] value=","
        value[4]: Ident[198,210] value="sizingMethod"
        value[5]: Delim[210,211] value="="
        value[6]: String[211,217] value="test" value[212,216]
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
.test{color:red;filter:progid:DXImageTransform.Microsoft.AlphaImageLoader(src='images/transparent-border.png',sizingMethod='scale') progid:DXImageTransform.Microsoft.AlphaImageLoader(src='test.png',sizingMethod='test')}
```
