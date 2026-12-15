## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] function[4,10|4,9] number[10,11]integer whitespace[11,12] number[12,13]integer whitespace[13,14] number[14,15]integer right-parenthesis[15,16] right-curly-bracket[16,17] end=17
```

## parses: tree

```
Stylesheet[0,17]
  rules: QualifiedRule[0,17] block[1,17]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,16] name="x" name[2,3] value[4,16]
      value: Function[4,16] name="oklab" name[4,9]
        value[0]: Number[10,11] value=1 integer value[10,11]
        value[1]: Whitespace[11,12] value=" "
        value[2]: Number[12,13] value=0 integer value[12,13]
        value[3]: Whitespace[13,14] value=" "
        value[4]: Number[14,15] value=0 integer value[14,15]
```

## prints {"mode":"beautify"}: code

```
a {
  x: oklab(1 0 0);
}

```

## prints {"mode":"minify"}: code

```
a{x:#fff}
```

## prints {"mode":"copy"}: code

```
a{x:oklab(1 0 0)}
```
