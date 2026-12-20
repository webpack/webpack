## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,15] colon[15,16] whitespace[16,17] string[17,23|18,22] comma[23,24] whitespace[24,25] function[25,29|25,28] ident[29,35] right-parenthesis[35,36] semicolon[36,37] whitespace[37,38] right-curly-bracket[38,39] end=39
```

## parses: tree

```
Stylesheet[0,39]
  rules: QualifiedRule[0,39] block[2,39]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,36] name="font-family" name[4,15] value[17,36]
      value[0]: String[17,23] value="font" value[18,22]
      value[1]: Comma[23,24] value=","
      value[2]: Whitespace[24,25] value=" "
      value[3]: Function[25,36] name="var" name[25,28]
        value: Ident[29,35] value="--font"
```

## prints {"mode":"beautify"}: code

```
a {
  font-family: "font", var(--font);
}

```

## prints {"mode":"minify"}: code

```
a{font-family:"font",var(--font)}
```

## prints {"mode":"copy"}: code

```
a { font-family: "font", var(--font); }
```
