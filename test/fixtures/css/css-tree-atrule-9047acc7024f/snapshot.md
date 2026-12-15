## tokenizes: tokens

```
at-keyword[0,5|1,5] whitespace[5,6] ident[6,7] comma[7,8] whitespace[8,9] ident[9,10] whitespace[10,11] function[11,13|11,12] number[13,14]integer number[14,16]integer right-parenthesis[16,17] whitespace[17,18] left-curly-bracket[18,19] ident[19,20] colon[20,21] ident[21,22] right-curly-bracket[22,23] end=23
```

## parses: tree

```
Stylesheet[0,23]
  rules: AtRule[0,23] name="test" name[1,5] block[18,23]
    prelude[0]: Whitespace[5,6] value=" "
    prelude[1]: Ident[6,7] value="x"
    prelude[2]: Comma[7,8] value=","
    prelude[3]: Whitespace[8,9] value=" "
    prelude[4]: Ident[9,10] value="y"
    prelude[5]: Whitespace[10,11] value=" "
    prelude[6]: Function[11,17] name="x" name[11,12]
      value[0]: Number[13,14] value=1 integer value[13,14]
      value[1]: Number[14,16] value=2 integer value[14,16]
    prelude[7]: Whitespace[17,18] value=" "
    declarations: Declaration[19,22] name="p" name[19,20] value[21,22]
      value: Ident[21,22] value="v"
```

## prints {"mode":"beautify"}: code

```
@test x, y x(1+2) {
  p: v;
}

```

## prints {"mode":"minify"}: code

```
@test x,y x(1+2){p:v}
```

## prints {"mode":"copy"}: code

```
@test x, y x(1+2) {p:v}
```
