## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] function[8,18|8,17] ident[18,20] whitespace[20,21] ident[21,25] comma[25,26] function[26,30|26,29] number[30,33]integer whitespace[33,34] number[34,36]integer whitespace[36,37] number[37,38]integer right-parenthesis[38,39] comma[39,40] ident[40,44] right-parenthesis[44,45] right-curly-bracket[45,46] end=46
```

## parses: tree

```
Stylesheet[0,46]
  rules: QualifiedRule[0,46] block[1,46]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,45] name="color" name[2,7] value[8,45]
      value: Function[8,45] name="color-mix" name[8,17]
        value[0]: Ident[18,20] value="in"
        value[1]: Whitespace[20,21] value=" "
        value[2]: Ident[21,25] value="srgb"
        value[3]: Comma[25,26] value=","
        value[4]: Function[26,39] name="rgb" name[26,29]
          value[0]: Number[30,33] value=300 integer value[30,33]
          value[1]: Whitespace[33,34] value=" "
          value[2]: Number[34,36] value=-5 integer value[34,36]
          value[3]: Whitespace[36,37] value=" "
          value[4]: Number[37,38] value=0 integer value[37,38]
        value[5]: Comma[39,40] value=","
        value[6]: Ident[40,44] value="blue"
```

## prints {"mode":"beautify"}: code

```
a {
  color: color-mix(in srgb, rgb(300 -5 0), blue);
}

```

## prints {"mode":"minify"}: code

```
a{color:color(srgb .5 0 .5)}
```

## prints {"mode":"copy"}: code

```
a{color:color-mix(in srgb,rgb(300 -5 0),blue)}
```
