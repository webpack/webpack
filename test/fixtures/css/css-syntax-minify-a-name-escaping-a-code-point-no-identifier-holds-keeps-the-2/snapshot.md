## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,9] colon[9,10] number[10,11]integer semicolon[11,12] ident[12,17] colon[17,18] function[18,22|18,21] ident[22,29] right-parenthesis[29,30] right-curly-bracket[30,31] end=31
```

## parses: tree

```
Stylesheet[0,31]
  rules: QualifiedRule[0,31] block[1,31]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,11] name="--a\u0001b" name[2,9] value[10,11]
      value: Number[10,11] value=1 integer value[10,11]
    declarations[1]: Declaration[12,30] name="color" name[12,17] value[18,30]
      value: Function[18,30] name="var" name[18,21]
        value: Ident[22,29] value="--a\u0001b"
```

## prints {"mode":"beautify"}: code

```
a {
  --a\1 b: 1;
  color: var(--a\1 b);
}

```

## prints {"mode":"minify"}: code

```
a{--a\1 b:1;color:var(--a\1 b)}
```

## prints {"mode":"copy"}: code

```
a{--a\1 b:1;color:var(--a\1 b)}
```
