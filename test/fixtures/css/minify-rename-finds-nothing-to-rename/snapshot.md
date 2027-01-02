## tokenizes: tokens

```
comment[0,25|2,23|0,2]/* whitespace[25,26] delim[26,27] ident[27,28] whitespace[28,29] left-curly-bracket[29,30] whitespace[30,31] ident[31,40] colon[40,41] whitespace[41,42] ident[42,50] whitespace[50,51] dimension[51,53|51,52|52,53]integer semicolon[53,54] whitespace[54,55] ident[55,62] colon[62,63] whitespace[63,64] number[64,65]integer semicolon[65,66] whitespace[66,67] ident[67,77] colon[77,78] whitespace[78,79] ident[79,84] whitespace[84,85] function[85,98|85,97] number[98,99]integer comma[99,100] whitespace[100,101] number[101,102]integer comma[102,103] whitespace[103,104] number[104,105]integer comma[105,106] whitespace[106,107] number[107,108]integer right-parenthesis[108,109] whitespace[109,110] dimension[110,112|110,111|111,112]integer whitespace[112,113] right-curly-bracket[113,114] whitespace[114,115] end=115
```

## parses: tree

```
Stylesheet[25,115]
  rules: QualifiedRule[26,114] block[29,114]
    prelude[0]: Delim[26,27] value="."
    prelude[1]: Ident[27,28] value="a"
    prelude[2]: Whitespace[28,29] value=" "
    declarations[0]: Declaration[31,53] name="animation" name[31,40] value[42,53]
      value[0]: Ident[42,50] value="slide-in"
      value[1]: Whitespace[50,51] value=" "
      value[2]: Dimension[51,53] name="s" value=1 integer name[52,53] value[51,52]
    declarations[1]: Declaration[55,65] name="z-index" name[55,62] value[64,65]
      value: Number[64,65] value=9 integer value[64,65]
    declarations[2]: Declaration[67,113] name="transition" name[67,77] value[79,112]
      value[0]: Ident[79,84] value="color"
      value[1]: Whitespace[84,85] value=" "
      value[2]: Function[85,109] name="cubic-bezier" name[85,97]
        value[0]: Number[98,99] value=0 integer value[98,99]
        value[1]: Comma[99,100] value=","
        value[2]: Whitespace[100,101] value=" "
        value[3]: Number[101,102] value=0 integer value[101,102]
        value[4]: Comma[102,103] value=","
        value[5]: Whitespace[103,104] value=" "
        value[6]: Number[104,105] value=1 integer value[104,105]
        value[7]: Comma[105,106] value=","
        value[8]: Whitespace[106,107] value=" "
        value[9]: Number[107,108] value=1 integer value[107,108]
      value[3]: Whitespace[109,110] value=" "
      value[4]: Dimension[110,112] name="s" value=1 integer name[111,112] value[110,111]
```

## prints {"mode":"beautify"}: code

```
/* No @keyframes here. */
.a {
  animation: slide-in 1s;
  z-index: 9;
  transition: color cubic-bezier(0, 0, 1, 1) 1s;
}

```

## prints {"mode":"minify"}: code

```
.a{z-index:9;transition:color 1s linear;animation:slide-in 1s}
```

## prints {"mode":"minify","transforms":{"renameKeyframes":true,"rebaseZIndex":true}}: code

```
.a{z-index:9;transition:color 1s linear;animation:slide-in 1s}
```

## prints {"mode":"copy"}: code

```
/* No @keyframes here. */
.a { animation: slide-in 1s; z-index: 9; transition: color cubic-bezier(0, 0, 1, 1) 1s }

```
