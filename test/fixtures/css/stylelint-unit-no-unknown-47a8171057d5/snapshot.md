## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,20] colon[20,21] whitespace[21,22] function[22,26|22,25] string[26,37|27,36] right-parenthesis[37,38] comma[38,39] whitespace[39,40] function[40,50|40,49] function[50,54|50,53] string[54,66|55,65] right-parenthesis[66,67] whitespace[67,68] dimension[68,70|68,69|69,70]integer right-parenthesis[70,71] comma[71,72] whitespace[72,73] function[73,83|73,82] function[83,87|83,86] string[87,98|88,97] right-parenthesis[98,99] whitespace[99,100] dimension[100,102|100,101|101,102]integer right-parenthesis[102,103] whitespace[103,104] right-curly-bracket[104,105] end=105
```

## parses: tree

```
Stylesheet[0,105]
  rules: QualifiedRule[0,105] block[2,105]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,104] name="background-image" name[4,20] value[22,103]
      value[0]: Function[22,38] name="url" name[22,25]
        value: String[26,37] value="first.png" value[27,36]
      value[1]: Comma[38,39] value=","
      value[2]: Whitespace[39,40] value=" "
      value[3]: Function[40,71] name="image-set" name[40,49]
        value[0]: Function[50,67] name="url" name[50,53]
          value: String[54,66] value="second.png" value[55,65]
        value[1]: Whitespace[67,68] value=" "
        value[2]: Dimension[68,70] name="x" value=1 integer name[69,70] value[68,69]
      value[4]: Comma[71,72] value=","
      value[5]: Whitespace[72,73] value=" "
      value[6]: Function[73,103] name="image-set" name[73,82]
        value[0]: Function[83,99] name="url" name[83,86]
          value: String[87,98] value="third.png" value[88,97]
        value[1]: Whitespace[99,100] value=" "
        value[2]: Dimension[100,102] name="x" value=1 integer name[101,102] value[100,101]
```

## prints {"mode":"beautify"}: code

```
a {
  background-image:
    url("first.png"), image-set(url("second.png") 1x),
    image-set(url("third.png") 1x);
}

```

## prints {"mode":"minify"}: code

```
a{background-image:url(first.png),image-set(url(second.png) 1x),image-set(url(third.png) 1x)}
```

## prints {"mode":"copy"}: code

```
a { background-image: url('first.png'), image-set(url('second.png') 1x), image-set(url('third.png') 1x) }
```
