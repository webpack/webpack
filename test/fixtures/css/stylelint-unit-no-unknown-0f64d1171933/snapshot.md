## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,20] colon[20,21] whitespace[21,22] function[22,40|22,39] string[40,52|41,51] whitespace[52,53] dimension[53,55|53,54|54,55]integer comma[55,56] whitespace[56,57] string[57,69|58,68] whitespace[69,70] dimension[70,72|70,71|71,72]integer right-parenthesis[72,73] whitespace[73,74] right-curly-bracket[74,75] end=75
```

## parses: tree

```
Stylesheet[0,75]
  rules: QualifiedRule[0,75] block[2,75]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,74] name="background-image" name[4,20] value[22,73]
      value: Function[22,73] name="-webkit-image-set" name[22,39]
        value[0]: String[40,52] value="img-1x.jpg" value[41,51]
        value[1]: Whitespace[52,53] value=" "
        value[2]: Dimension[53,55] name="x" value=1 integer name[54,55] value[53,54]
        value[3]: Comma[55,56] value=","
        value[4]: Whitespace[56,57] value=" "
        value[5]: String[57,69] value="img-2x.jpg" value[58,68]
        value[6]: Whitespace[69,70] value=" "
        value[7]: Dimension[70,72] name="x" value=2 integer name[71,72] value[70,71]
```

## prints {"mode":"beautify"}: code

```
a {
  background-image: -webkit-image-set("img-1x.jpg" 1x, "img-2x.jpg" 2x);
}

```

## prints {"mode":"minify"}: code

```
a{background-image:-webkit-image-set("img-1x.jpg" 1x,"img-2x.jpg" 2x)}
```

## prints {"mode":"copy"}: code

```
a { background-image: -webkit-image-set('img-1x.jpg' 1x, 'img-2x.jpg' 2x) }
```
