## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] function[4,8|4,7] percentage[8,11|8,10]integer whitespace[11,12] number[12,15]integer whitespace[15,16] number[16,20]integer right-parenthesis[20,21] right-curly-bracket[21,22] end=22
```

## parses: tree

```
Stylesheet[0,22]
  rules: QualifiedRule[0,22] block[1,22]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,21] name="x" name[2,3] value[4,21]
      value: Function[4,21] name="lab" name[4,7]
        value[0]: Percentage[8,11] value=50 integer value[8,10]
        value[1]: Whitespace[11,12] value=" "
        value[2]: Number[12,15] value=100 integer value[12,15]
        value[3]: Whitespace[15,16] value=" "
        value[4]: Number[16,20] value=-100 integer value[16,20]
```

## prints {"mode":"beautify"}: code

```
a {
  x: lab(50% 100 -100);
}

```

## prints {"mode":"minify"}: code

```
a{x:lab(50% 100 -100)}
```

## prints {"mode":"copy"}: code

```
a{x:lab(50% 100 -100)}
```
