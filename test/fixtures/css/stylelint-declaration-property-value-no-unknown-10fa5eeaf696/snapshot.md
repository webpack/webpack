## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,20] colon[20,21] whitespace[21,22] function[22,32|22,31] ident[32,34] whitespace[34,35] ident[35,42] comma[42,43] whitespace[43,44] ident[44,47] comma[47,48] whitespace[48,49] ident[49,53] right-parenthesis[53,54] semicolon[54,55] whitespace[55,56] right-curly-bracket[56,57] end=57
```

## parses: tree

```
Stylesheet[0,57]
  rules: QualifiedRule[0,57] block[2,57]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,54] name="background-color" name[4,20] value[22,54]
      value: Function[22,54] name="color-mix" name[22,31]
        value[0]: Ident[32,34] value="in"
        value[1]: Whitespace[34,35] value=" "
        value[2]: Ident[35,42] value="unknown"
        value[3]: Comma[42,43] value=","
        value[4]: Whitespace[43,44] value=" "
        value[5]: Ident[44,47] value="red"
        value[6]: Comma[47,48] value=","
        value[7]: Whitespace[48,49] value=" "
        value[8]: Ident[49,53] value="blue"
```

## prints {"mode":"beautify"}: code

```
a {
  background-color: color-mix(in unknown, red, blue);
}

```

## prints {"mode":"minify"}: code

```
a{background-color:color-mix(in unknown,red,blue)}
```

## prints {"mode":"copy"}: code

```
a { background-color: color-mix(in unknown, red, blue); }
```
