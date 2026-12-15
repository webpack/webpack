## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] hash[8,15|9,15] semicolon[15,16] ident[16,21] colon[21,22] function[22,26|22,25] ident[26,30] whitespace[30,31] function[31,37|31,36] ident[37,47] whitespace[47,48] number[48,50]number whitespace[50,51] number[51,53]number whitespace[53,54] number[54,56]number right-parenthesis[56,57] whitespace[57,58] ident[58,59] whitespace[59,60] ident[60,61] whitespace[61,62] ident[62,63] right-parenthesis[63,64] right-curly-bracket[64,65] end=65
```

## parses: tree

```
Stylesheet[0,65]
  rules: QualifiedRule[0,65] block[1,65]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,15] name="color" name[2,7] value[8,15]
      value: Hash[8,15] value="00829c" name[9,15]
    declarations[1]: Declaration[16,64] name="color" name[16,21] value[22,64]
      value: Function[22,64] name="rgb" name[22,25]
        value[0]: Ident[26,30] value="from"
        value[1]: Whitespace[30,31] value=" "
        value[2]: Function[31,57] name="color" name[31,36]
          value[0]: Ident[37,47] value="display-p3"
          value[1]: Whitespace[47,48] value=" "
          value[2]: Number[48,50] value=0.2 value[48,50]
          value[3]: Whitespace[50,51] value=" "
          value[4]: Number[51,53] value=0.5 value[51,53]
          value[5]: Whitespace[53,54] value=" "
          value[6]: Number[54,56] value=0.6 value[54,56]
        value[3]: Whitespace[57,58] value=" "
        value[4]: Ident[58,59] value="r"
        value[5]: Whitespace[59,60] value=" "
        value[6]: Ident[60,61] value="g"
        value[7]: Whitespace[61,62] value=" "
        value[8]: Ident[62,63] value="b"
```

## prints {"mode":"beautify"}: code

```
a {
  color: #00829c;
  color: rgb(from color(display-p3 0.2 0.5 0.6) r g b);
}

```

## prints {"mode":"minify"}: code

```
a{color:#00829c;color:rgb(from color(display-p3 .2 .5 .6) r g b)}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 100","firefox 100","safari 15.4"]}}: code

```
a{color:#00829c;color:rgb(from color(display-p3 .2 .5 .6) r g b)}
```

## prints {"mode":"copy"}: code

```
a{color:#00829c;color:rgb(from color(display-p3 .2 .5 .6) r g b)}
```
