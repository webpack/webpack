## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] delim[2,3] ident[3,9] colon[9,10] ident[10,16] colon[16,17] ident[17,33] delim[33,34] ident[34,43] delim[43,44] function[44,61|44,60] ident[61,64] delim[64,65] string[65,96|66,95] comma[96,97] ident[97,109] delim[109,110] string[110,117|111,116] right-parenthesis[117,118] right-curly-bracket[118,119] end=119
```

## parses: tree

```
Stylesheet[0,119]
  rules: QualifiedRule[0,119] block[1,119]
    prelude: Ident[0,1] value="a"
```

## parses: errors

```
warning[118,119]:unexpected-right-curly-bracket
```

## prints {"mode":"beautify"}: code

```
a {
  *filter: progid:DXImageTransform.Microsoft.AlphaImageLoader(src='images/transparent-border.png',sizingMethod='scale');
}

```

## prints {"mode":"minify"}: code

```
a{*filter:progid:DXImageTransform.Microsoft.AlphaImageLoader(src='images/transparent-border.png',sizingMethod='scale')}
```

## prints {"mode":"copy"}: code

```
a{*filter:progid:DXImageTransform.Microsoft.AlphaImageLoader(src='images/transparent-border.png',sizingMethod='scale')}
```
