## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,8] colon[8,9] number[9,10]integer semicolon[10,11] ident[11,21] colon[21,22] function[22,26|22,25] ident[26,29] right-parenthesis[29,30] right-curly-bracket[30,31] end=31
```

## parses: tree

```
Stylesheet[0,31]
  rules: QualifiedRule[0,31] block[1,31]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,10] name="margin" name[2,8] value[9,10]
      value: Number[9,10] value=0 integer value[9,10]
    declarations[1]: Declaration[11,30] name="margin-top" name[11,21] value[22,30]
      value: Function[22,30] name="var" name[22,25]
        value: Ident[26,29] value="--t"
```

## prints {"mode":"beautify"}: code

```
a {
  margin: 0;
  margin-top: var(--t);
}

```

## prints {"mode":"minify"}: code

```
a{margin:0;margin-top:var(--t)}
```

## prints {"mode":"copy"}: code

```
a{margin:0;margin-top:var(--t)}
```
