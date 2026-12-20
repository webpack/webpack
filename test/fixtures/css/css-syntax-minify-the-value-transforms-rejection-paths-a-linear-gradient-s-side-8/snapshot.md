## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,12] colon[12,13] function[13,29|13,28] ident[29,31] whitespace[31,32] ident[32,35] comma[35,36] function[36,40|36,39] number[40,41]integer whitespace[41,42] number[42,43]integer whitespace[43,44] number[44,45]integer right-parenthesis[45,46] comma[46,47] ident[47,59] right-parenthesis[59,60] right-curly-bracket[60,61] end=61
```

## parses: tree

```
Stylesheet[0,61]
  rules: QualifiedRule[0,61] block[1,61]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,60] name="background" name[2,12] value[13,60]
      value: Function[13,60] name="linear-gradient" name[13,28]
        value[0]: Ident[29,31] value="to"
        value[1]: Whitespace[31,32] value=" "
        value[2]: Ident[32,35] value="top"
        value[3]: Comma[35,36] value=","
        value[4]: Function[36,46] name="rgb" name[36,39]
          value[0]: Number[40,41] value=1 integer value[40,41]
          value[1]: Whitespace[41,42] value=" "
          value[2]: Number[42,43] value=2 integer value[42,43]
          value[3]: Whitespace[43,44] value=" "
          value[4]: Number[44,45] value=3 integer value[44,45]
        value[5]: Comma[46,47] value=","
        value[6]: Ident[47,59] value="currentcolor"
```

## prints {"mode":"beautify"}: code

```
a {
  background: linear-gradient(to top, rgb(1 2 3), currentcolor);
}

```

## prints {"mode":"minify"}: code

```
a{background:linear-gradient(currentcolor,#010203)}
```

## prints {"mode":"copy"}: code

```
a{background:linear-gradient(to top,rgb(1 2 3),currentcolor)}
```
