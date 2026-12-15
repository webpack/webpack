## tokenizes: tokens

```
delim[0,1] ident[1,4] whitespace[4,5] left-curly-bracket[5,6] whitespace[6,7] ident[7,17] colon[17,18] whitespace[18,19] function[19,35|19,34] ident[35,40] comma[40,41] whitespace[41,42] ident[42,47] right-parenthesis[47,48] semicolon[48,49] whitespace[49,50] right-curly-bracket[50,51] end=51
```

## parses: tree

```
Stylesheet[0,51]
  rules: QualifiedRule[0,51] block[5,51]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,4] value="foo"
    prelude[2]: Whitespace[4,5] value=" "
    declarations: Declaration[7,48] name="background" name[7,17] value[19,48]
      value: Function[19,48] name="linear-gradient" name[19,34]
        value[0]: Ident[35,40] value="black"
        value[1]: Comma[40,41] value=","
        value[2]: Whitespace[41,42] value=" "
        value[3]: Ident[42,47] value="white"
```

## prints {"mode":"beautify"}: code

```
.foo {
  background: linear-gradient(black, white);
}

```

## prints {"mode":"minify"}: code

```
.foo{background:linear-gradient(#000,#fff)}
```

## prints {"mode":"copy"}: code

```
.foo { background: linear-gradient(black, white); }
```
