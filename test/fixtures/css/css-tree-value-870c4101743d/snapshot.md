## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] left-parenthesis[4,5] whitespace[5,7] ident[7,8] whitespace[8,10] delim[10,11] whitespace[11,13] number[13,14]integer whitespace[14,16] right-parenthesis[16,17] right-curly-bracket[17,18] end=18
```

## parses: tree

```
Stylesheet[0,18]
  rules: QualifiedRule[0,18] block[1,18]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,17] name="p" name[2,3] value[4,17]
      value: SimpleBlock[4,17] value="("
        value[0]: Whitespace[5,7] value="  "
        value[1]: Ident[7,8] value="x"
        value[2]: Whitespace[8,10] value="  "
        value[3]: Delim[10,11] value="+"
        value[4]: Whitespace[11,13] value="  "
        value[5]: Number[13,14] value=1 integer value[13,14]
        value[6]: Whitespace[14,16] value="  "
```

## prints {"mode":"beautify"}: code

```
a {
  p: (x + 1);
}

```

## prints {"mode":"minify"}: code

```
a{p:(x + 1)}
```

## prints {"mode":"copy"}: code

```
a{p:(  x  +  1  )}
```
