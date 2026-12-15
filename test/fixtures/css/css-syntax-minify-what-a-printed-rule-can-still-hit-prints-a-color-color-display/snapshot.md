## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] function[8,14|8,13] ident[14,24] whitespace[24,25] number[25,26]integer whitespace[26,27] number[27,28]integer whitespace[28,29] number[29,30]integer right-parenthesis[30,31] semicolon[31,32] ident[32,42] colon[42,43] function[43,49|43,48] ident[49,59] whitespace[59,60] number[60,61]integer whitespace[61,62] number[62,63]integer whitespace[63,64] number[64,65]integer right-parenthesis[65,66] right-curly-bracket[66,67] end=67
```

## parses: tree

```
Stylesheet[0,67]
  rules: QualifiedRule[0,67] block[1,67]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,31] name="color" name[2,7] value[8,31]
      value: Function[8,31] name="color" name[8,13]
        value[0]: Ident[14,24] value="display-p3"
        value[1]: Whitespace[24,25] value=" "
        value[2]: Number[25,26] value=1 integer value[25,26]
        value[3]: Whitespace[26,27] value=" "
        value[4]: Number[27,28] value=0 integer value[27,28]
        value[5]: Whitespace[28,29] value=" "
        value[6]: Number[29,30] value=0 integer value[29,30]
    declarations[1]: Declaration[32,66] name="background" name[32,42] value[43,66]
      value: Function[43,66] name="color" name[43,48]
        value[0]: Ident[49,59] value="display-p3"
        value[1]: Whitespace[59,60] value=" "
        value[2]: Number[60,61] value=0 integer value[60,61]
        value[3]: Whitespace[61,62] value=" "
        value[4]: Number[62,63] value=1 integer value[62,63]
        value[5]: Whitespace[63,64] value=" "
        value[6]: Number[64,65] value=0 integer value[64,65]
```

## prints {"mode":"beautify"}: code

```
a {
  color: color(display-p3 1 0 0);
  background: color(display-p3 0 1 0);
}

```

## prints {"mode":"minify"}: code

```
a{color:color(display-p3 1 0 0);background:color(display-p3 0 1 0)}
```

## prints {"environment":{"browsers":["chrome 60"]},"mode":"minify"}: code

```
a{color:red;color:color(display-p3 1 0 0);background:#0f0;background:color(display-p3 0 1 0)}
```

## prints {"mode":"copy"}: code

```
a{color:color(display-p3 1 0 0);background:color(display-p3 0 1 0)}
```
