## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] hash[8,15|9,15] semicolon[15,16] ident[16,21] colon[21,22] function[22,26|22,25] ident[26,30] whitespace[30,31] function[31,37|31,36] number[37,39]number whitespace[39,40] number[40,42]number whitespace[42,43] number[43,46]integer right-parenthesis[46,47] whitespace[47,48] ident[48,49] whitespace[49,50] ident[50,51] whitespace[51,52] ident[52,53] right-parenthesis[53,54] right-curly-bracket[54,55] end=55
```

## parses: tree

```
Stylesheet[0,55]
  rules: QualifiedRule[0,55] block[1,55]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,15] name="color" name[2,7] value[8,15]
      value: Hash[8,15] value="00747a" name[9,15]
    declarations[1]: Declaration[16,54] name="color" name[16,21] value[22,54]
      value: Function[22,54] name="rgb" name[22,25]
        value[0]: Ident[26,30] value="from"
        value[1]: Whitespace[30,31] value=" "
        value[2]: Function[31,47] name="oklch" name[31,36]
          value[0]: Number[37,39] value=0.5 value[37,39]
          value[1]: Whitespace[39,40] value=" "
          value[2]: Number[40,42] value=0.1 value[40,42]
          value[3]: Whitespace[42,43] value=" "
          value[4]: Number[43,46] value=200 integer value[43,46]
        value[3]: Whitespace[47,48] value=" "
        value[4]: Ident[48,49] value="r"
        value[5]: Whitespace[49,50] value=" "
        value[6]: Ident[50,51] value="g"
        value[7]: Whitespace[51,52] value=" "
        value[8]: Ident[52,53] value="b"
```

## prints {"mode":"beautify"}: code

```
a {
  color: #00747a;
  color: rgb(from oklch(0.5 0.1 200) r g b);
}

```

## prints {"mode":"minify"}: code

```
a{color:#00747a;color:rgb(from oklch(.5 .1 200) r g b)}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 100","firefox 100","safari 15.4"]}}: code

```
a{color:#00747a;color:rgb(from oklch(.5 .1 200) r g b)}
```

## prints {"mode":"copy"}: code

```
a{color:#00747a;color:rgb(from oklch(.5 .1 200) r g b)}
```
