## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,8] comment[8,16|10,14|8,10]/* colon[16,17] comment[17,25|19,23|17,19]/* ident[25,31] colon[31,32] ident[32,48] delim[48,49] ident[49,58] delim[58,59] function[59,76|59,75] comment[76,81|78,79|76,78]/* ident[81,84] delim[84,85] string[85,116|86,115] comment[116,121|118,119|116,118]/* comma[121,122] comment[122,127|124,125|122,124]/* ident[127,139] delim[139,140] string[140,147|141,146] right-parenthesis[147,148] right-curly-bracket[148,149] end=149
```

## parses: tree

```
Stylesheet[0,149]
  rules: QualifiedRule[0,149] block[1,149]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,148] name="filter" name[2,8] value[25,148]
      value[0]: Ident[25,31] value="progid"
      value[1]: Colon[31,32] value=":"
      value[2]: Ident[32,48] value="DXImageTransform"
      value[3]: Delim[48,49] value="."
      value[4]: Ident[49,58] value="Microsoft"
      value[5]: Delim[58,59] value="."
      value[6]: Function[59,148] name="AlphaImageLoader" name[59,75]
        value[0]: Ident[81,84] value="src"
        value[1]: Delim[84,85] value="="
        value[2]: String[85,116] value="images/transparent-border.png" value[86,115]
        value[3]: Comma[121,122] value=","
        value[4]: Ident[127,139] value="sizingMethod"
        value[5]: Delim[139,140] value="="
        value[6]: String[140,147] value="scale" value[141,146]
```

## prints {"mode":"beautify"}: code

```
a {
  filter/*test*/:/*test*/ progid:DXImageTransform.Microsoft.AlphaImageLoader(/*)*/src='images/transparent-border.png'/*)*/,/*)*/sizingMethod='scale');
}

```

## prints {"mode":"minify"}: code

```
a{filter:progid:DXImageTransform.Microsoft.AlphaImageLoader(src="images/transparent-border.png",sizingMethod="scale")}
```

## prints {"mode":"copy"}: code

```
a{filter/*test*/:/*test*/progid:DXImageTransform.Microsoft.AlphaImageLoader(/*)*/src='images/transparent-border.png'/*)*/,/*)*/sizingMethod='scale')}
```
