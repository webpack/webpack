## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,12] colon[12,13] function[13,29|13,28] ident[29,31] whitespace[31,32] ident[32,35] comma[35,36] function[36,42|36,41] ident[42,52] whitespace[52,53] number[53,54]integer whitespace[54,55] number[55,56]integer whitespace[56,57] number[57,58]integer right-parenthesis[58,59] ident[59,60] comma[60,61] ident[61,65] right-parenthesis[65,66] right-curly-bracket[66,67] end=67
```

## parses: tree

```
Stylesheet[0,67]
  rules: QualifiedRule[0,67] block[1,67]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,66] name="background" name[2,12] value[13,66]
      value: Function[13,66] name="linear-gradient" name[13,28]
        value[0]: Ident[29,31] value="to"
        value[1]: Whitespace[31,32] value=" "
        value[2]: Ident[32,35] value="top"
        value[3]: Comma[35,36] value=","
        value[4]: Function[36,59] name="color" name[36,41]
          value[0]: Ident[42,52] value="display-p3"
          value[1]: Whitespace[52,53] value=" "
          value[2]: Number[53,54] value=1 integer value[53,54]
          value[3]: Whitespace[54,55] value=" "
          value[4]: Number[55,56] value=0 integer value[55,56]
          value[5]: Whitespace[56,57] value=" "
          value[6]: Number[57,58] value=0 integer value[57,58]
        value[5]: Ident[59,60] value="x"
        value[6]: Comma[60,61] value=","
        value[7]: Ident[61,65] value="blue"
```

## prints {"mode":"beautify"}: code

```
a {
  background: linear-gradient(to top, color(display-p3 1 0 0)x, blue);
}

```

## prints {"mode":"minify"}: code

```
a{background:linear-gradient(0deg,color(display-p3 1 0 0)x,blue)}
```

## prints {"mode":"copy"}: code

```
a{background:linear-gradient(to top,color(display-p3 1 0 0)x,blue)}
```
