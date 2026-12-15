## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,20] colon[20,21] whitespace[21,22] function[22,32|22,31] function[32,36|32,35] string[36,47|37,46] right-parenthesis[47,48] whitespace[48,49] function[49,54|49,53] dimension[54,56|54,55|55,56]integer whitespace[56,57] delim[57,58] whitespace[58,59] number[59,60]integer right-parenthesis[60,61] comma[61,62] whitespace[62,63] function[63,67|63,66] string[67,79|68,78] right-parenthesis[79,80] whitespace[80,81] function[81,86|81,85] dimension[86,88|86,87|87,88]integer whitespace[88,89] delim[89,90] whitespace[90,91] dimension[91,95|91,94|94,95]number right-parenthesis[95,96] right-parenthesis[96,97] semicolon[97,98] whitespace[98,99] right-curly-bracket[99,100] end=100
```

## parses: tree

```
Stylesheet[0,100]
  rules: QualifiedRule[0,100] block[2,100]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,97] name="background-image" name[4,20] value[22,97]
      value: Function[22,97] name="image-set" name[22,31]
        value[0]: Function[32,48] name="url" name[32,35]
          value: String[36,47] value="first.png" value[37,46]
        value[1]: Whitespace[48,49] value=" "
        value[2]: Function[49,61] name="calc" name[49,53]
          value[0]: Dimension[54,56] name="x" value=1 integer name[55,56] value[54,55]
          value[1]: Whitespace[56,57] value=" "
          value[2]: Delim[57,58] value="*"
          value[3]: Whitespace[58,59] value=" "
          value[4]: Number[59,60] value=1 integer value[59,60]
        value[3]: Comma[61,62] value=","
        value[4]: Whitespace[62,63] value=" "
        value[5]: Function[63,80] name="url" name[63,66]
          value: String[67,79] value="second.png" value[68,78]
        value[6]: Whitespace[80,81] value=" "
        value[7]: Function[81,96] name="calc" name[81,85]
          value[0]: Dimension[86,88] name="x" value=1 integer name[87,88] value[86,87]
          value[1]: Whitespace[88,89] value=" "
          value[2]: Delim[89,90] value="+"
          value[3]: Whitespace[90,91] value=" "
          value[4]: Dimension[91,95] name="x" value=0.5 name[94,95] value[91,94]
```

## prints {"mode":"beautify"}: code

```
a {
  background-image: image-set(
    url("first.png") calc(1x * 1),
    url("second.png") calc(1x + 0.5x)
  );
}

```

## prints {"mode":"minify"}: code

```
a{background-image:image-set(url(first.png) 1x,url(second.png) 1.5x)}
```

## prints {"mode":"copy"}: code

```
a { background-image: image-set(url('first.png') calc(1x * 1), url('second.png') calc(1x + 0.5x)); }
```
