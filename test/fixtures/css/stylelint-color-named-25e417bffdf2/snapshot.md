## tokenizes: tokens

```
length 436, sha256 43da9d93e5809899
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,14] colon[14,15] whitespace[15,16] hash[16,20|17,20] comma[20,21] whitespace[21,22] function[22,26|22,25] whitespace[26,27] n
…
] comma[29,30] whitespace[30,32] number[32,33]integer whitespace[33,34] comma[34,35] whitespace[35,38] number[38,39]integer right-parenthesis[39,40] whitespace[40,41] right-curly-bracket[41,42] end=42
```

## parses: tree

```
length 906, sha256 ebd8dc75bb3aa4a4
Stylesheet[0,42]
  rules: QualifiedRule[0,42] block[2,42]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,41] name="background" name[4,14
…
3]
        value[6]: Whitespace[33,34] value=" "
        value[7]: Comma[34,35] value=","
        value[8]: Whitespace[35,38] value="\r\n "
        value[9]: Number[38,39] value=0 integer value[38,39]
```

## prints {"mode":"beautify"}: code

```
a {
  background: #302, rgb(0 , 0 , 0);
}
```

## prints {"mode":"minify"}: code

```
a{background:#302,#000}
```

## prints {"mode":"copy"}: code

```
"a { background: #302, rgb(\n0 ,\n 0 ,\r\n 0) }"
```
