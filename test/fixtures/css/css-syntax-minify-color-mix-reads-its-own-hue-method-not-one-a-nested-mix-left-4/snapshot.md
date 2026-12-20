## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] function[8,18|8,17] ident[18,20] whitespace[20,21] ident[21,24] whitespace[24,25] ident[25,31] whitespace[31,32] ident[32,35] comma[35,36] function[36,40|36,39] number[40,42]integer whitespace[42,43] percentage[43,46|43,45]integer whitespace[46,47] percentage[47,50|47,49]integer right-parenthesis[50,51] whitespace[51,52] percentage[52,55|52,54]integer comma[55,56] function[56,60|56,59] number[60,62]integer whitespace[62,63] percentage[63,66|63,65]integer whitespace[66,67] percentage[67,70|67,69]integer right-parenthesis[70,71] right-parenthesis[71,72] right-curly-bracket[72,73] end=73
```

## parses: tree

```
Stylesheet[0,73]
  rules: QualifiedRule[0,73] block[1,73]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,72] name="color" name[2,7] value[8,72]
      value: Function[8,72] name="color-mix" name[8,17]
        value[0]: Ident[18,20] value="in"
        value[1]: Whitespace[20,21] value=" "
        value[2]: Ident[21,24] value="hsl"
        value[3]: Whitespace[24,25] value=" "
        value[4]: Ident[25,31] value="longer"
        value[5]: Whitespace[31,32] value=" "
        value[6]: Ident[32,35] value="hue"
        value[7]: Comma[35,36] value=","
        value[8]: Function[36,51] name="hsl" name[36,39]
          value[0]: Number[40,42] value=60 integer value[40,42]
          value[1]: Whitespace[42,43] value=" "
          value[2]: Percentage[43,46] value=50 integer value[43,45]
          value[3]: Whitespace[46,47] value=" "
          value[4]: Percentage[47,50] value=40 integer value[47,49]
        value[9]: Whitespace[51,52] value=" "
        value[10]: Percentage[52,55] value=30 integer value[52,54]
        value[11]: Comma[55,56] value=","
        value[12]: Function[56,71] name="hsl" name[56,59]
          value[0]: Number[60,62] value=30 integer value[60,62]
          value[1]: Whitespace[62,63] value=" "
          value[2]: Percentage[63,66] value=50 integer value[63,65]
          value[3]: Whitespace[66,67] value=" "
          value[4]: Percentage[67,70] value=40 integer value[67,69]
```

## prints {"mode":"beautify"}: code

```
a {
  color: color-mix(in hsl longer hue, hsl(60 50% 40%) 30%, hsl(30 50% 40%));
}

```

## prints {"mode":"minify"}: code

```
a{color:#8a3399}
```

## prints {"mode":"copy"}: code

```
a{color:color-mix(in hsl longer hue,hsl(60 50% 40%) 30%,hsl(30 50% 40%))}
```
