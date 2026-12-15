## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,8] colon[8,9] whitespace[9,10] string[10,16|11,15] comma[16,17] whitespace[17,18] at-keyword[18,30|19,30] semicolon[30,31] whitespace[31,32] right-curly-bracket[32,33] end=33
```

## parses: tree

```
Stylesheet[0,33]
  rules: QualifiedRule[0,33] block[2,33]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,30] name="font" name[4,8] value[10,30]
      value[0]: String[10,16] value="font" value[11,15]
      value[1]: Comma[16,17] value=","
      value[2]: Whitespace[17,18] value=" "
      value[3]: AtKeyword[18,30] value="font-family" name[19,30]
```

## prints {"mode":"beautify"}: code

```
a {
  font: "font", @font-family;
}

```

## prints {"mode":"minify"}: code

```
a{font:font,@font-family}
```

## prints {"mode":"copy"}: code

```
a { font: "font", @font-family; }
```
