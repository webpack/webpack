## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] function[4,10|4,9] percentage[10,13|10,12]integer whitespace[13,14] number[14,16]number whitespace[16,17] number[17,20]integer right-parenthesis[20,21] right-curly-bracket[21,22] end=22
```

## parses: tree

```
Stylesheet[0,22]
  rules: QualifiedRule[0,22] block[1,22]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,21] name="x" name[2,3] value[4,21]
      value: Function[4,21] name="oklch" name[4,9]
        value[0]: Percentage[10,13] value=70 integer value[10,12]
        value[1]: Whitespace[13,14] value=" "
        value[2]: Number[14,16] value=0.1 value[14,16]
        value[3]: Whitespace[16,17] value=" "
        value[4]: Number[17,20] value=200 integer value[17,20]
```

## prints {"mode":"beautify"}: code

```
a {
  x: oklch(70% 0.1 200);
}

```

## prints {"mode":"minify"}: code

```
a{x:oklch(70% .1 200)}
```

## prints {"mode":"copy"}: code

```
a{x:oklch(70% .1 200)}
```
