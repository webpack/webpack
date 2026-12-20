## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,14] colon[14,15] whitespace[15,16] function[16,26|16,25] string[26,37|27,36] whitespace[37,38] dimension[38,40|38,39|39,40]integer comma[40,41] whitespace[41,42] string[42,53|43,52] whitespace[53,54] dimension[54,56|54,55|55,56]integer right-parenthesis[56,57] whitespace[57,58] ident[58,62] whitespace[62,63] dimension[63,66|63,65|65,66]integer whitespace[66,67] delim[67,68] whitespace[68,69] percentage[69,72|69,71]integer whitespace[72,73] percentage[73,76|73,75]integer whitespace[76,77] ident[77,85] semicolon[85,86] whitespace[86,87] right-curly-bracket[87,88] end=88
```

## parses: tree

```
Stylesheet[0,88]
  rules: QualifiedRule[0,88] block[2,88]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,85] name="background" name[4,14] value[16,85]
      value[0]: Function[16,57] name="image-set" name[16,25]
        value[0]: String[26,37] value="img1x.png" value[27,36]
        value[1]: Whitespace[37,38] value=" "
        value[2]: Dimension[38,40] name="x" value=1 integer name[39,40] value[38,39]
        value[3]: Comma[40,41] value=","
        value[4]: Whitespace[41,42] value=" "
        value[5]: String[42,53] value="img2x.png" value[43,52]
        value[6]: Whitespace[53,54] value=" "
        value[7]: Dimension[54,56] name="x" value=2 integer name[55,56] value[54,55]
      value[1]: Whitespace[57,58] value=" "
      value[2]: Ident[58,62] value="left"
      value[3]: Whitespace[62,63] value=" "
      value[4]: Dimension[63,66] name="x" value=20 integer name[65,66] value[63,65]
      value[5]: Whitespace[66,67] value=" "
      value[6]: Delim[67,68] value="/"
      value[7]: Whitespace[68,69] value=" "
      value[8]: Percentage[69,72] value=15 integer value[69,71]
      value[9]: Whitespace[72,73] value=" "
      value[10]: Percentage[73,76] value=60 integer value[73,75]
      value[11]: Whitespace[76,77] value=" "
      value[12]: Ident[77,85] value="repeat-x"
```

## prints {"mode":"beautify"}: code

```
a {
  background: image-set("img1x.png" 1x, "img2x.png" 2x) left 20x / 15% 60% repeat-x;
}

```

## prints {"mode":"minify"}: code

```
a{background:image-set("img1x.png" 1x,"img2x.png" 2x)left 20x/15%60%repeat-x}
```

## prints {"mode":"copy"}: code

```
a { background: image-set('img1x.png' 1x, 'img2x.png' 2x) left 20x / 15% 60% repeat-x; }
```
