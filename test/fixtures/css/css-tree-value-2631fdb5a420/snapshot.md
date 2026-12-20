## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] function[4,9|4,8] whitespace[9,11] ident[11,12] whitespace[12,14] delim[14,15] whitespace[15,17] ident[17,18] whitespace[18,20] right-parenthesis[20,21] right-curly-bracket[21,22] end=22
```

## parses: tree

```
Stylesheet[0,22]
  rules: QualifiedRule[0,22] block[1,22]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,21] name="p" name[2,3] value[4,21]
      value: Function[4,21] name="test" name[4,8]
        value[0]: Whitespace[9,11] value="  "
        value[1]: Ident[11,12] value="x"
        value[2]: Whitespace[12,14] value="  "
        value[3]: Delim[14,15] value="+"
        value[4]: Whitespace[15,17] value="  "
        value[5]: Ident[17,18] value="y"
        value[6]: Whitespace[18,20] value="  "
```

## prints {"mode":"beautify"}: code

```
a {
  p: test(x + y);
}

```

## prints {"mode":"minify"}: code

```
a{p:test(x + y)}
```

## prints {"mode":"copy"}: code

```
a{p:test(  x  +  y  )}
```
