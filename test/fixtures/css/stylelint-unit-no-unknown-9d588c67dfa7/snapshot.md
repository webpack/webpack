## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,14] colon[14,15] whitespace[15,16] comment[16,29|18,27|16,18]/* whitespace[29,30] function[30,40|30,39] string[40,51|41,50] whitespace[51,52] dimension[52,54|52,53|53,54]integer comma[54,55] whitespace[55,56] string[56,67|57,66] whitespace[67,68] dimension[68,70|68,69|69,70]integer right-parenthesis[70,71] whitespace[71,72] ident[72,76] whitespace[76,77] dimension[77,80|77,79|79,80]integer whitespace[80,81] delim[81,82] whitespace[82,83] percentage[83,86|83,85]integer whitespace[86,87] percentage[87,90|87,89]integer whitespace[90,91] ident[91,99] semicolon[99,100] whitespace[100,101] right-curly-bracket[101,102] end=102
```

## parses: tree

```
Stylesheet[0,102]
  rules: QualifiedRule[0,102] block[2,102]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,99] name="background" name[4,14] value[30,99]
      value[0]: Function[30,71] name="image-set" name[30,39]
        value[0]: String[40,51] value="img1x.png" value[41,50]
        value[1]: Whitespace[51,52] value=" "
        value[2]: Dimension[52,54] name="x" value=1 integer name[53,54] value[52,53]
        value[3]: Comma[54,55] value=","
        value[4]: Whitespace[55,56] value=" "
        value[5]: String[56,67] value="img2x.png" value[57,66]
        value[6]: Whitespace[67,68] value=" "
        value[7]: Dimension[68,70] name="x" value=2 integer name[69,70] value[68,69]
      value[1]: Whitespace[71,72] value=" "
      value[2]: Ident[72,76] value="left"
      value[3]: Whitespace[76,77] value=" "
      value[4]: Dimension[77,80] name="x" value=20 integer name[79,80] value[77,79]
      value[5]: Whitespace[80,81] value=" "
      value[6]: Delim[81,82] value="/"
      value[7]: Whitespace[82,83] value=" "
      value[8]: Percentage[83,86] value=15 integer value[83,85]
      value[9]: Whitespace[86,87] value=" "
      value[10]: Percentage[87,90] value=60 integer value[87,89]
      value[11]: Whitespace[90,91] value=" "
      value[12]: Ident[91,99] value="repeat-x"
```

## prints {"mode":"beautify"}: code

```
a {
  background: /* comment */ image-set("img1x.png" 1x, "img2x.png" 2x) left 20x / 15% 60% repeat-x;
}

```

## prints {"mode":"minify"}: code

```
a{background:image-set("img1x.png" 1x,"img2x.png" 2x)left 20x/15%60%repeat-x}
```

## prints {"mode":"copy"}: code

```
a { background: /* comment */ image-set('img1x.png' 1x, 'img2x.png' 2x) left 20x / 15% 60% repeat-x; }
```
