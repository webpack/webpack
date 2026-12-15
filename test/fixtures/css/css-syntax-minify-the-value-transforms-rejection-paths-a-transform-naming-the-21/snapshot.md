## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,11] colon[11,12] function[12,22|12,21] function[22,26|22,25] ident[26,29] right-parenthesis[29,30] comma[30,31] number[31,32]integer right-parenthesis[32,33] right-curly-bracket[33,34] end=34
```

## parses: tree

```
Stylesheet[0,34]
  rules: QualifiedRule[0,34] block[1,34]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,33] name="transform" name[2,11] value[12,33]
      value: Function[12,33] name="translate" name[12,21]
        value[0]: Function[22,30] name="var" name[22,25]
          value: Ident[26,29] value="--x"
        value[1]: Comma[30,31] value=","
        value[2]: Number[31,32] value=0 integer value[31,32]
```

## prints {"mode":"beautify"}: code

```
a {
  transform: translate(var(--x), 0);
}

```

## prints {"mode":"minify"}: code

```
a{transform:translate(var(--x),0)}
```

## prints {"mode":"copy"}: code

```
a{transform:translate(var(--x),0)}
```
