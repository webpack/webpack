## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,10] colon[10,11] whitespace[11,12] function[12,16|12,15] string[16,30|17,29] right-parenthesis[30,31] comma[31,32] whitespace[32,33] ident[33,40] semicolon[40,41] whitespace[41,42] right-curly-bracket[42,43] end=43
```

## parses: tree

```
Stylesheet[0,43]
  rules: QualifiedRule[0,43] block[2,43]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,40] name="cursor" name[4,10] value[12,40]
      value[0]: Function[12,31] name="url" name[12,15]
        value: String[16,30] value="pointer.cur " value[17,29]
      value[1]: Comma[31,32] value=","
      value[2]: Whitespace[32,33] value=" "
      value[3]: Ident[33,40] value="pointer"
```

## prints {"mode":"beautify"}: code

```
a {
  cursor: url("pointer.cur "), pointer;
}

```

## prints {"mode":"minify"}: code

```
a{cursor:url("pointer.cur "),pointer}
```

## prints {"mode":"copy"}: code

```
a { cursor: url("pointer.cur "), pointer; }
```
