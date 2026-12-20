## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,11] colon[11,12] function[12,18|12,17] function[18,22|18,21] ident[22,25] right-parenthesis[25,26] whitespace[26,27] number[27,28]integer whitespace[28,29] number[29,30]integer whitespace[30,31] number[31,32]integer right-parenthesis[32,33] right-curly-bracket[33,34] end=34
```

## parses: tree

```
Stylesheet[0,34]
  rules: QualifiedRule[0,34] block[1,34]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,33] name="clip-path" name[2,11] value[12,33]
      value: Function[12,33] name="inset" name[12,17]
        value[0]: Function[18,26] name="var" name[18,21]
          value: Ident[22,25] value="--a"
        value[1]: Whitespace[26,27] value=" "
        value[2]: Number[27,28] value=0 integer value[27,28]
        value[3]: Whitespace[28,29] value=" "
        value[4]: Number[29,30] value=0 integer value[29,30]
        value[5]: Whitespace[30,31] value=" "
        value[6]: Number[31,32] value=0 integer value[31,32]
```

## prints {"mode":"beautify"}: code

```
a {
  clip-path: inset(var(--a) 0 0 0);
}

```

## prints {"mode":"minify"}: code

```
a{clip-path:inset(var(--a) 0 0 0)}
```

## prints {"mode":"copy"}: code

```
a{clip-path:inset(var(--a) 0 0 0)}
```
