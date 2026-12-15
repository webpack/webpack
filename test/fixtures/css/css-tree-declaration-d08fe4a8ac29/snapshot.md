## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,9] colon[9,10] ident[10,16] colon[16,17] ident[17,33] delim[33,34] ident[34,43] delim[43,44] function[44,61|44,60] ident[61,64] delim[64,65] string[65,96|66,95] comma[96,97] ident[97,109] delim[109,110] string[110,117|111,116] right-parenthesis[117,118] right-curly-bracket[118,119] end=119
```

## parses: tree

```
Stylesheet[0,119]
  rules: QualifiedRule[0,119] block[1,119]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,118] name="_filter" name[2,9] value[10,118]
      value[0]: Ident[10,16] value="progid"
      value[1]: Colon[16,17] value=":"
      value[2]: Ident[17,33] value="DXImageTransform"
      value[3]: Delim[33,34] value="."
      value[4]: Ident[34,43] value="Microsoft"
      value[5]: Delim[43,44] value="."
      value[6]: Function[44,118] name="AlphaImageLoader" name[44,60]
        value[0]: Ident[61,64] value="src"
        value[1]: Delim[64,65] value="="
        value[2]: String[65,96] value="images/transparent-border.png" value[66,95]
        value[3]: Comma[96,97] value=","
        value[4]: Ident[97,109] value="sizingMethod"
        value[5]: Delim[109,110] value="="
        value[6]: String[110,117] value="scale" value[111,116]
```

## prints {"mode":"beautify"}: code

```
a {
  _filter: progid:DXImageTransform.Microsoft.AlphaImageLoader(src='images/transparent-border.png',sizingMethod='scale');
}

```

## prints {"mode":"minify"}: code

```
a{_filter:progid:DXImageTransform.Microsoft.AlphaImageLoader(src="images/transparent-border.png",sizingMethod="scale")}
```

## prints {"mode":"copy"}: code

```
a{_filter:progid:DXImageTransform.Microsoft.AlphaImageLoader(src='images/transparent-border.png',sizingMethod='scale')}
```
