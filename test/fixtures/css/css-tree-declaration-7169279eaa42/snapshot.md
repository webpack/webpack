## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,8] comment[8,16|10,14|8,10]/* colon[16,17] comment[17,25|19,23|17,19]/* ident[25,31] colon[31,32] ident[32,48] delim[48,49] ident[49,58] delim[58,59] function[59,76|59,75] ident[76,79] delim[79,80] string[80,111|81,110] comma[111,112] ident[112,124] delim[124,125] string[125,132|126,131] right-parenthesis[132,133] right-curly-bracket[133,134] end=134
```

## parses: tree

```
Stylesheet[0,134]
  rules: QualifiedRule[0,134] block[1,134]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,133] name="filter" name[2,8] value[25,133]
      value[0]: Ident[25,31] value="progid"
      value[1]: Colon[31,32] value=":"
      value[2]: Ident[32,48] value="DXImageTransform"
      value[3]: Delim[48,49] value="."
      value[4]: Ident[49,58] value="Microsoft"
      value[5]: Delim[58,59] value="."
      value[6]: Function[59,133] name="AlphaImageLoader" name[59,75]
        value[0]: Ident[76,79] value="src"
        value[1]: Delim[79,80] value="="
        value[2]: String[80,111] value="images/transparent-border.png" value[81,110]
        value[3]: Comma[111,112] value=","
        value[4]: Ident[112,124] value="sizingMethod"
        value[5]: Delim[124,125] value="="
        value[6]: String[125,132] value="scale" value[126,131]
```

## prints {"mode":"beautify"}: code

```
a {
  filter/*test*/:/*test*/ progid:DXImageTransform.Microsoft.AlphaImageLoader(src='images/transparent-border.png',sizingMethod='scale');
}

```

## prints {"mode":"minify"}: code

```
a{filter:progid:DXImageTransform.Microsoft.AlphaImageLoader(src="images/transparent-border.png",sizingMethod="scale")}
```

## prints {"mode":"copy"}: code

```
a{filter/*test*/:/*test*/progid:DXImageTransform.Microsoft.AlphaImageLoader(src='images/transparent-border.png',sizingMethod='scale')}
```
