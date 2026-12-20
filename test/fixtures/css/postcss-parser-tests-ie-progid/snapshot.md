## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,8] ident[8,14] colon[14,15] whitespace[15,16] ident[16,22] colon[22,23] ident[23,39] delim[39,40] ident[40,49] delim[49,50] function[50,55|50,54] ident[55,66] delim[66,67] number[67,68]integer right-parenthesis[68,69] whitespace[69,70] ident[70,76] colon[76,77] ident[77,93] delim[93,94] ident[94,103] delim[103,104] function[104,110|104,109] ident[110,118] delim[118,119] number[119,120]integer right-parenthesis[120,121] semicolon[121,122] whitespace[122,123] right-curly-bracket[123,124] whitespace[124,125] end=125
```

## parses: tree

```
Stylesheet[0,125]
  rules: QualifiedRule[0,124] block[2,124]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[8,121] name="filter" name[8,14] value[16,121]
      value[0]: Ident[16,22] value="progid"
      value[1]: Colon[22,23] value=":"
      value[2]: Ident[23,39] value="DXImageTransform"
      value[3]: Delim[39,40] value="."
      value[4]: Ident[40,49] value="Microsoft"
      value[5]: Delim[49,50] value="."
      value[6]: Function[50,69] name="Blur" name[50,54]
        value[0]: Ident[55,66] value="pixelradius"
        value[1]: Delim[66,67] value="="
        value[2]: Number[67,68] value=2 integer value[67,68]
      value[7]: Whitespace[69,70] value=" "
      value[8]: Ident[70,76] value="progid"
      value[9]: Colon[76,77] value=":"
      value[10]: Ident[77,93] value="DXImageTransform"
      value[11]: Delim[93,94] value="."
      value[12]: Ident[94,103] value="Microsoft"
      value[13]: Delim[103,104] value="."
      value[14]: Function[104,121] name="Wheel" name[104,109]
        value[0]: Ident[110,118] value="duration"
        value[1]: Delim[118,119] value="="
        value[2]: Number[119,120] value=3 integer value[119,120]
```

## prints {"mode":"beautify"}: code

```
a {
  filter: progid:DXImageTransform.Microsoft.Blur(pixelradius=2) progid:DXImageTransform.Microsoft.Wheel(duration=3);
}

```

## prints {"mode":"minify"}: code

```
a{filter:progid:DXImageTransform.Microsoft.Blur(pixelradius=2)progid:DXImageTransform.Microsoft.Wheel(duration=3)}
```

## prints {"mode":"copy"}: code

```
a {
    filter: progid:DXImageTransform.Microsoft.Blur(pixelradius=2) progid:DXImageTransform.Microsoft.Wheel(duration=3);
}

```
