## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,14] colon[14,15] whitespace[15,16] ident[16,19] comma[19,20] whitespace[20,21] function[21,42|21,41] dimension[42,47|42,44|44,47]integer comma[47,48] whitespace[48,49] ident[49,53] comma[53,54] whitespace[54,55] ident[55,58] right-parenthesis[58,59] semicolon[59,60] whitespace[60,61] right-curly-bracket[61,62] end=62
```

## parses: tree

```
Stylesheet[0,62]
  rules: QualifiedRule[0,62] block[2,62]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,59] name="background" name[4,14] value[16,59]
      value[0]: Ident[16,19] value="red"
      value[1]: Comma[19,20] value=","
      value[2]: Whitespace[20,21] value=" "
      value[3]: Function[21,59] name="-moz-linear-gradient" name[21,41]
        value[0]: Dimension[42,47] name="deg" value=45 integer name[44,47] value[42,44]
        value[1]: Comma[47,48] value=","
        value[2]: Whitespace[48,49] value=" "
        value[3]: Ident[49,53] value="blue"
        value[4]: Comma[53,54] value=","
        value[5]: Whitespace[54,55] value=" "
        value[6]: Ident[55,58] value="red"
```

## prints {"mode":"beautify"}: code

```
a {
  background: red, -moz-linear-gradient(45deg, blue, red);
}

```

## prints {"mode":"minify"}: code

```
a{background:red,-moz-linear-gradient(45deg,blue,red)}
```

## prints {"mode":"copy"}: code

```
a { background: red, -moz-linear-gradient(45deg, blue, red); }
```
