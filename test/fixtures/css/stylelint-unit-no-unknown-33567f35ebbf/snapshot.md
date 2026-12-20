## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,20] colon[20,21] whitespace[21,22] function[22,32|22,31] string[32,43|33,42] whitespace[43,44] dimension[44,48|44,45|45,48]integer comma[48,49] whitespace[49,50] string[50,61|51,60] whitespace[61,62] dimension[62,64|62,63|63,64]integer right-parenthesis[64,65] semicolon[65,66] whitespace[66,67] right-curly-bracket[67,68] end=68
```

## parses: tree

```
Stylesheet[0,68]
  rules: QualifiedRule[0,68] block[2,68]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,65] name="background-image" name[4,20] value[22,65]
      value: Function[22,65] name="image-set" name[22,31]
        value[0]: String[32,43] value="img1x.png" value[33,42]
        value[1]: Whitespace[43,44] value=" "
        value[2]: Dimension[44,48] name="pix" value=1 integer name[45,48] value[44,45]
        value[3]: Comma[48,49] value=","
        value[4]: Whitespace[49,50] value=" "
        value[5]: String[50,61] value="img2x.png" value[51,60]
        value[6]: Whitespace[61,62] value=" "
        value[7]: Dimension[62,64] name="x" value=2 integer name[63,64] value[62,63]
```

## prints {"mode":"beautify"}: code

```
a {
  background-image: image-set("img1x.png" 1pix, "img2x.png" 2x);
}

```

## prints {"mode":"minify"}: code

```
a{background-image:image-set("img1x.png" 1pix,"img2x.png" 2x)}
```

## prints {"mode":"copy"}: code

```
a { background-image: image-set('img1x.png' 1pix, 'img2x.png' 2x); }
```
