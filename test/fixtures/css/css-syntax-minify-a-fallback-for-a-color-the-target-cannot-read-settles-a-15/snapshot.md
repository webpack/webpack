## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] hash[8,15|9,15]# semicolon[15,16] ident[16,21] colon[21,22] function[22,26|22,25] ident[26,30] whitespace[30,31] function[31,35|31,34] number[35,37]integer whitespace[37,38] number[38,40]integer whitespace[40,41] number[41,43]integer right-parenthesis[43,44] whitespace[44,45] ident[45,46] whitespace[46,47] ident[47,48] whitespace[48,49] ident[49,50] right-parenthesis[50,51] right-curly-bracket[51,52] end=52
```

## parses: tree

```
Stylesheet[0,52]
  rules: QualifiedRule[0,52] block[1,52]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,15] name="color" name[2,7] value[8,15]
      value: Hash[8,15] value="a26757" id name[9,15]
    declarations[1]: Declaration[16,51] name="color" name[16,21] value[22,51]
      value: Function[22,51] name="rgb" name[22,25]
        value[0]: Ident[26,30] value="from"
        value[1]: Whitespace[30,31] value=" "
        value[2]: Function[31,44] name="lch" name[31,34]
          value[0]: Number[35,37] value=50 integer value[35,37]
          value[1]: Whitespace[37,38] value=" "
          value[2]: Number[38,40] value=30 integer value[38,40]
          value[3]: Whitespace[40,41] value=" "
          value[4]: Number[41,43] value=40 integer value[41,43]
        value[3]: Whitespace[44,45] value=" "
        value[4]: Ident[45,46] value="r"
        value[5]: Whitespace[46,47] value=" "
        value[6]: Ident[47,48] value="g"
        value[7]: Whitespace[48,49] value=" "
        value[8]: Ident[49,50] value="b"
```

## prints {"mode":"beautify"}: code

```
a {
  color: #a26757;
  color: rgb(from lch(50 30 40) r g b);
}

```

## prints {"mode":"minify"}: code

```
a{color:#a26757;color:rgb(from lch(50 30 40) r g b)}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 100","firefox 100","safari 15.4"]}}: code

```
a{color:#a26757;color:rgb(from lch(50 30 40) r g b)}
```

## prints {"mode":"copy"}: code

```
a{color:#a26757;color:rgb(from lch(50 30 40) r g b)}
```
