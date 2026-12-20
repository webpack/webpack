## tokenizes: tokens

```
at-keyword[0,5|1,5] whitespace[5,7] ident[7,8] whitespace[8,10] ident[10,11] whitespace[11,13] left-curly-bracket[13,14] whitespace[14,16] ident[16,17] whitespace[17,19] colon[19,20] whitespace[20,22] ident[22,23] whitespace[23,25] right-curly-bracket[25,26] end=26
```

## parses: tree

```
Stylesheet[0,26]
  rules: AtRule[0,26] name="test" name[1,5] block[13,26]
    prelude[0]: Whitespace[5,7] value="  "
    prelude[1]: Ident[7,8] value="x"
    prelude[2]: Whitespace[8,10] value="  "
    prelude[3]: Ident[10,11] value="y"
    prelude[4]: Whitespace[11,13] value="  "
    declarations: Declaration[16,25] name="p" name[16,17] value[22,23]
      value: Ident[22,23] value="v"
```

## prints {"mode":"beautify"}: code

```
@test x y {
  p: v;
}

```

## prints {"mode":"minify"}: code

```
@test x y{p:v}
```

## prints {"mode":"copy"}: code

```
@test  x  y  {  p  :  v  }
```
