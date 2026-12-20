## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,14] colon[14,15] function[15,21|15,20] ident[21,31] whitespace[31,32] number[32,33]integer whitespace[33,34] number[34,35]integer whitespace[35,36] number[36,37]integer right-parenthesis[37,38] whitespace[38,39] ident[39,42] whitespace[42,43] ident[43,46] right-curly-bracket[46,47] whitespace[47,48] ident[48,49] left-curly-bracket[49,50] ident[50,62] colon[62,63] function[63,69|63,68] ident[69,79] whitespace[79,80] number[80,81]integer whitespace[81,82] number[82,83]integer whitespace[83,84] number[84,85]integer right-parenthesis[85,86] whitespace[86,87] function[87,91|87,90] number[91,92]integer whitespace[92,93] number[93,94]integer whitespace[94,95] number[95,96]integer right-parenthesis[96,97] whitespace[97,98] ident[98,101] right-curly-bracket[101,102] whitespace[102,103] ident[103,104] left-curly-bracket[104,105] ident[105,117] colon[117,118] function[118,124|118,123] ident[124,134] whitespace[134,135] number[135,136]integer whitespace[136,137] number[137,138]integer whitespace[138,139] number[139,140]integer right-parenthesis[140,141] whitespace[141,142] hash[142,149|143,149] whitespace[149,150] hash[150,157|151,157] whitespace[157,158] hash[158,165|159,165] delim[165,166] ident[166,175] right-curly-bracket[175,176] whitespace[176,177] ident[177,178] left-curly-bracket[178,179] ident[179,191] colon[191,192] function[192,198|192,197] ident[198,208] whitespace[208,209] number[209,210]integer whitespace[210,211] number[211,212]integer whitespace[212,213] number[213,214]integer right-parenthesis[214,215] whitespace[215,216] function[216,220|216,219] number[220,221]integer whitespace[221,222] number[222,223]integer whitespace[223,224] number[224,225]integer whitespace[225,226] delim[226,227] whitespace[227,228] percentage[228,231|228,230]integer right-parenthesis[231,232] whitespace[232,233] ident[233,236] right-curly-bracket[236,237] whitespace[237,238] end=238
```

## parses: tree

```
Stylesheet[0,238]
  rules[0]: QualifiedRule[0,47] block[1,47]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,46] name="border-color" name[2,14] value[15,46]
      value[0]: Function[15,38] name="color" name[15,20]
        value[0]: Ident[21,31] value="display-p3"
        value[1]: Whitespace[31,32] value=" "
        value[2]: Number[32,33] value=1 integer value[32,33]
        value[3]: Whitespace[33,34] value=" "
        value[4]: Number[34,35] value=0 integer value[34,35]
        value[5]: Whitespace[35,36] value=" "
        value[6]: Number[36,37] value=0 integer value[36,37]
      value[1]: Whitespace[38,39] value=" "
      value[2]: Ident[39,42] value="red"
      value[3]: Whitespace[42,43] value=" "
      value[4]: Ident[43,46] value="red"
  rules[1]: QualifiedRule[48,102] block[49,102]
    prelude: Ident[48,49] value="b"
    declarations: Declaration[50,101] name="border-color" name[50,62] value[63,101]
      value[0]: Function[63,86] name="color" name[63,68]
        value[0]: Ident[69,79] value="display-p3"
        value[1]: Whitespace[79,80] value=" "
        value[2]: Number[80,81] value=1 integer value[80,81]
        value[3]: Whitespace[81,82] value=" "
        value[4]: Number[82,83] value=0 integer value[82,83]
        value[5]: Whitespace[83,84] value=" "
        value[6]: Number[84,85] value=0 integer value[84,85]
      value[1]: Whitespace[86,87] value=" "
      value[2]: Function[87,97] name="rgb" name[87,90]
        value[0]: Number[91,92] value=1 integer value[91,92]
        value[1]: Whitespace[92,93] value=" "
        value[2]: Number[93,94] value=2 integer value[93,94]
        value[3]: Whitespace[94,95] value=" "
        value[4]: Number[95,96] value=3 integer value[95,96]
      value[3]: Whitespace[97,98] value=" "
      value[4]: Ident[98,101] value="red"
  rules[2]: QualifiedRule[103,176] block[104,176]
    prelude: Ident[103,104] value="c"
    declarations: Declaration[105,175] name="BORDER-COLOR" important name[105,117] value[118,165]
      value[0]: Function[118,141] name="color" name[118,123]
        value[0]: Ident[124,134] value="display-p3"
        value[1]: Whitespace[134,135] value=" "
        value[2]: Number[135,136] value=0 integer value[135,136]
        value[3]: Whitespace[136,137] value=" "
        value[4]: Number[137,138] value=1 integer value[137,138]
        value[5]: Whitespace[138,139] value=" "
        value[6]: Number[139,140] value=0 integer value[139,140]
      value[1]: Whitespace[141,142] value=" "
      value[2]: Hash[142,149] value="010203" name[143,149]
      value[3]: Whitespace[149,150] value=" "
      value[4]: Hash[150,157] value="010203" name[151,157]
      value[5]: Whitespace[157,158] value=" "
      value[6]: Hash[158,165] value="010203" name[159,165]
  rules[3]: QualifiedRule[177,237] block[178,237]
    prelude: Ident[177,178] value="d"
    declarations: Declaration[179,236] name="border-color" name[179,191] value[192,236]
      value[0]: Function[192,215] name="color" name[192,197]
        value[0]: Ident[198,208] value="display-p3"
        value[1]: Whitespace[208,209] value=" "
        value[2]: Number[209,210] value=1 integer value[209,210]
        value[3]: Whitespace[210,211] value=" "
        value[4]: Number[211,212] value=0 integer value[211,212]
        value[5]: Whitespace[212,213] value=" "
        value[6]: Number[213,214] value=0 integer value[213,214]
      value[1]: Whitespace[215,216] value=" "
      value[2]: Function[216,232] name="rgb" name[216,219]
        value[0]: Number[220,221] value=1 integer value[220,221]
        value[1]: Whitespace[221,222] value=" "
        value[2]: Number[222,223] value=2 integer value[222,223]
        value[3]: Whitespace[223,224] value=" "
        value[4]: Number[224,225] value=3 integer value[224,225]
        value[5]: Whitespace[225,226] value=" "
        value[6]: Delim[226,227] value="/"
        value[7]: Whitespace[227,228] value=" "
        value[8]: Percentage[228,231] value=50 integer value[228,230]
      value[3]: Whitespace[232,233] value=" "
      value[4]: Ident[233,236] value="red"
```

## prints {"mode":"beautify"}: code

```
a {
  border-color: color(display-p3 1 0 0) red red;
}
b {
  border-color: color(display-p3 1 0 0) rgb(1 2 3) red;
}
c {
  border-color: color(display-p3 0 1 0) #010203 #010203 #010203 !important;
}
d {
  border-color: color(display-p3 1 0 0) rgb(1 2 3 / 50%) red;
}

```

## prints {"mode":"minify"}: code

```
a{border-color:color(display-p3 1 0 0)red red}b{border-color:color(display-p3 1 0 0)#010203 red}c{border-color:color(display-p3 0 1 0)#010203#010203!important}d{border-color:color(display-p3 1 0 0)#01020380 red}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 100","firefox 100","safari 15.4"]}}: code

```
a{border-color:red;border-color:color(display-p3 1 0 0)red red}b{border-color:red#010203;border-color:color(display-p3 1 0 0)#010203 red}c{border-color:#0f0#010203#010203!important;border-color:color(display-p3 0 1 0)#010203#010203!important}d{border-color:red#01020380;border-color:color(display-p3 1 0 0)#01020380 red}
```

## prints {"mode":"copy"}: code

```
a{border-color:color(display-p3 1 0 0) red red}
b{border-color:color(display-p3 1 0 0) rgb(1 2 3) red}
c{BORDER-COLOR:color(display-p3 0 1 0) #010203 #010203 #010203!important}
d{border-color:color(display-p3 1 0 0) rgb(1 2 3 / 50%) red}

```
