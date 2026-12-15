## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,20] colon[20,21] whitespace[21,22] function[22,38|22,37] ident[38,40] whitespace[40,41] ident[41,46] comma[46,47] whitespace[47,48] ident[48,53] whitespace[53,54] function[54,59|54,58] percentage[59,63|59,62]integer whitespace[63,64] delim[64,65] whitespace[65,66] dimension[66,70|66,68|68,70]integer right-parenthesis[70,71] comma[71,72] whitespace[72,73] ident[73,79] right-parenthesis[79,80] semicolon[80,81] whitespace[81,82] right-curly-bracket[82,83] end=83
```

## parses: tree

```
Stylesheet[0,83]
  rules: QualifiedRule[0,83] block[2,83]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,80] name="background-image" name[4,20] value[22,80]
      value: Function[22,80] name="linear-gradient" name[22,37]
        value[0]: Ident[38,40] value="to"
        value[1]: Whitespace[40,41] value=" "
        value[2]: Ident[41,46] value="right"
        value[3]: Comma[46,47] value=","
        value[4]: Whitespace[47,48] value=" "
        value[5]: Ident[48,53] value="white"
        value[6]: Whitespace[53,54] value=" "
        value[7]: Function[54,71] name="cAlC" name[54,58]
          value[0]: Percentage[59,63] value=100 integer value[59,62]
          value[1]: Whitespace[63,64] value=" "
          value[2]: Delim[64,65] value="-"
          value[3]: Whitespace[65,66] value=" "
          value[4]: Dimension[66,70] name="em" value=50 integer name[68,70] value[66,68]
        value[8]: Comma[71,72] value=","
        value[9]: Whitespace[72,73] value=" "
        value[10]: Ident[73,79] value="silver"
```

## prints {"mode":"beautify"}: code

```
a {
  background-image: linear-gradient(to right, white calc(100% - 50em), silver);
}

```

## prints {"mode":"minify"}: code

```
a{background-image:linear-gradient(90deg,#fff calc(100% - 50em),silver)}
```

## prints {"mode":"copy"}: code

```
a { background-image: linear-gradient(to right, white cAlC(100% - 50em), silver); }
```
