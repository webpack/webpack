## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] hash[8,15|9,15] semicolon[15,16] ident[16,21] colon[21,22] function[22,26|22,25] ident[26,30] whitespace[30,31] function[31,35|31,34] number[35,38]integer whitespace[38,39] percentage[39,41|39,40]integer whitespace[41,42] percentage[42,44|42,43]integer right-parenthesis[44,45] whitespace[45,46] ident[46,47] whitespace[47,48] ident[48,49] whitespace[49,50] ident[50,51] right-parenthesis[51,52] right-curly-bracket[52,53] end=53
```

## parses: tree

```
Stylesheet[0,53]
  rules: QualifiedRule[0,53] block[1,53]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,15] name="color" name[2,7] value[8,15]
      value: Hash[8,15] value="00c3ff" name[9,15]
    declarations[1]: Declaration[16,52] name="color" name[16,21] value[22,52]
      value: Function[22,52] name="rgb" name[22,25]
        value[0]: Ident[26,30] value="from"
        value[1]: Whitespace[30,31] value=" "
        value[2]: Function[31,45] name="hwb" name[31,34]
          value[0]: Number[35,38] value=194 integer value[35,38]
          value[1]: Whitespace[38,39] value=" "
          value[2]: Percentage[39,41] value=0 integer value[39,40]
          value[3]: Whitespace[41,42] value=" "
          value[4]: Percentage[42,44] value=0 integer value[42,43]
        value[3]: Whitespace[45,46] value=" "
        value[4]: Ident[46,47] value="r"
        value[5]: Whitespace[47,48] value=" "
        value[6]: Ident[48,49] value="g"
        value[7]: Whitespace[49,50] value=" "
        value[8]: Ident[50,51] value="b"
```

## prints {"mode":"beautify"}: code

```
a {
  color: #00c3ff;
  color: rgb(from hwb(194 0% 0%) r g b);
}

```

## prints {"mode":"minify"}: code

```
a{color:#00c3ff;color:rgb(from hwb(194 0% 0%) r g b)}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 100","firefox 100","safari 15.4"]}}: code

```
a{color:#00c3ff;color:rgb(from hwb(194 0% 0%) r g b)}
```

## prints {"mode":"copy"}: code

```
a{color:#00c3ff;color:rgb(from hwb(194 0% 0%) r g b)}
```
