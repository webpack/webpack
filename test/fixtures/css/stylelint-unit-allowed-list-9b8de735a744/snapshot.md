## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,20] colon[20,21] whitespace[21,22] function[22,38|22,37] ident[38,40] whitespace[40,41] ident[41,46] comma[46,47] whitespace[47,48] ident[48,53] whitespace[53,54] function[54,59|54,58] dimension[59,64|59,62|62,64]integer whitespace[64,65] delim[65,66] whitespace[66,67] dimension[67,72|67,68|68,72]integer right-parenthesis[72,73] comma[73,74] whitespace[74,75] ident[75,81] right-parenthesis[81,82] semicolon[82,83] whitespace[83,84] right-curly-bracket[84,85] end=85
```

## parses: tree

```
Stylesheet[0,85]
  rules: QualifiedRule[0,85] block[2,85]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,82] name="background-image" name[4,20] value[22,82]
      value: Function[22,82] name="linear-gradient" name[22,37]
        value[0]: Ident[38,40] value="to"
        value[1]: Whitespace[40,41] value=" "
        value[2]: Ident[41,46] value="right"
        value[3]: Comma[46,47] value=","
        value[4]: Whitespace[47,48] value=" "
        value[5]: Ident[48,53] value="white"
        value[6]: Whitespace[53,54] value=" "
        value[7]: Function[54,73] name="calc" name[54,58]
          value[0]: Dimension[59,64] name="px" value=100 integer name[62,64] value[59,62]
          value[1]: Whitespace[64,65] value=" "
          value[2]: Delim[65,66] value="-"
          value[3]: Whitespace[66,67] value=" "
          value[4]: Dimension[67,72] name="vmin" value=5 integer name[68,72] value[67,68]
        value[8]: Comma[73,74] value=","
        value[9]: Whitespace[74,75] value=" "
        value[10]: Ident[75,81] value="silver"
```

## prints {"mode":"beautify"}: code

```
a {
  background-image: linear-gradient(
    to right,
    white calc(100px - 5vmin),
    silver
  );
}

```

## prints {"mode":"minify"}: code

```
a{background-image:linear-gradient(90deg,#fff calc(100px - 5vmin),silver)}
```

## prints {"mode":"copy"}: code

```
a { background-image: linear-gradient(to right, white calc(100px - 5vmin), silver); }
```
