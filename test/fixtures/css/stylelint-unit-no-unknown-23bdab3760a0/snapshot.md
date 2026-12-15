## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,20] colon[20,21] whitespace[21,22] function[22,32|22,31] string[32,44|33,43] whitespace[44,45] dimension[45,47|45,46|46,47]integer comma[47,48] whitespace[48,49] string[49,61|50,60] whitespace[61,62] dimension[62,64|62,63|63,64]integer comma[64,65] whitespace[65,66] string[66,78|67,77] whitespace[78,79] dimension[79,81|79,80|80,81]integer right-parenthesis[81,82] whitespace[82,83] right-curly-bracket[83,84] end=84
```

## parses: tree

```
Stylesheet[0,84]
  rules: QualifiedRule[0,84] block[2,84]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,83] name="background-image" name[4,20] value[22,82]
      value: Function[22,82] name="image-set" name[22,31]
        value[0]: String[32,44] value="img-1x.jpg" value[33,43]
        value[1]: Whitespace[44,45] value=" "
        value[2]: Dimension[45,47] name="x" value=1 integer name[46,47] value[45,46]
        value[3]: Comma[47,48] value=","
        value[4]: Whitespace[48,49] value=" "
        value[5]: String[49,61] value="img-2x.jpg" value[50,60]
        value[6]: Whitespace[61,62] value=" "
        value[7]: Dimension[62,64] name="x" value=2 integer name[63,64] value[62,63]
        value[8]: Comma[64,65] value=","
        value[9]: Whitespace[65,66] value=" "
        value[10]: String[66,78] value="img-3x.jpg" value[67,77]
        value[11]: Whitespace[78,79] value=" "
        value[12]: Dimension[79,81] name="x" value=3 integer name[80,81] value[79,80]
```

## prints {"mode":"beautify"}: code

```
a {
  background-image: image-set(
    "img-1x.jpg" 1x,
    "img-2x.jpg" 2x,
    "img-3x.jpg" 3x
  );
}

```

## prints {"mode":"minify"}: code

```
a{background-image:image-set("img-1x.jpg" 1x,"img-2x.jpg" 2x,"img-3x.jpg" 3x)}
```

## prints {"mode":"copy"}: code

```
a { background-image: image-set('img-1x.jpg' 1x, 'img-2x.jpg' 2x, 'img-3x.jpg' 3x) }
```
