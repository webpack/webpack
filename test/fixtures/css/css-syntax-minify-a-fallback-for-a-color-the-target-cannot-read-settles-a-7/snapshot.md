## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] hash[8,15|9,15]# semicolon[15,16] ident[16,21] colon[21,22] function[22,26|22,25] ident[26,30] whitespace[30,31] function[31,41|31,40] ident[41,43] whitespace[43,44] ident[44,49] comma[49,50] ident[50,53] comma[53,54] ident[54,58] right-parenthesis[58,59] whitespace[59,60] ident[60,61] whitespace[61,62] ident[62,63] whitespace[63,64] ident[64,65] right-parenthesis[65,66] right-curly-bracket[66,67] end=67
```

## parses: tree

```
Stylesheet[0,67]
  rules: QualifiedRule[0,67] block[1,67]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,15] name="color" name[2,7] value[8,15]
      value: Hash[8,15] value="ba00c2" id name[9,15]
    declarations[1]: Declaration[16,66] name="color" name[16,21] value[22,66]
      value: Function[22,66] name="rgb" name[22,25]
        value[0]: Ident[26,30] value="from"
        value[1]: Whitespace[30,31] value=" "
        value[2]: Function[31,59] name="color-mix" name[31,40]
          value[0]: Ident[41,43] value="in"
          value[1]: Whitespace[43,44] value=" "
          value[2]: Ident[44,49] value="oklch"
          value[3]: Comma[49,50] value=","
          value[4]: Ident[50,53] value="red"
          value[5]: Comma[53,54] value=","
          value[6]: Ident[54,58] value="blue"
        value[3]: Whitespace[59,60] value=" "
        value[4]: Ident[60,61] value="r"
        value[5]: Whitespace[61,62] value=" "
        value[6]: Ident[62,63] value="g"
        value[7]: Whitespace[63,64] value=" "
        value[8]: Ident[64,65] value="b"
```

## prints {"mode":"beautify"}: code

```
a {
  color: #ba00c2;
  color: rgb(from color-mix(in oklch, red, blue) r g b);
}

```

## prints {"mode":"minify"}: code

```
a{color:#ba00c2;color:rgb(from color-mix(in oklch,red,blue) r g b)}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 100","firefox 100","safari 15.4"]}}: code

```
a{color:#ba00c2;color:rgb(from color-mix(in oklch,red,blue) r g b)}
```

## prints {"mode":"copy"}: code

```
a{color:#ba00c2;color:rgb(from color-mix(in oklch,red,blue) r g b)}
```
