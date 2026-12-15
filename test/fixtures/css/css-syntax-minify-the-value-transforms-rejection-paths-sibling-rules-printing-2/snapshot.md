## tokenizes: tokens

```
colon[0,1] ident[1,5] left-curly-bracket[5,6] ident[6,9] colon[9,10] number[10,11]integer right-curly-bracket[11,12] colon[12,13] ident[13,17] left-curly-bracket[17,18] ident[18,21] colon[21,22] number[22,23]integer right-curly-bracket[23,24] end=24
```

## parses: tree

```
Stylesheet[0,24]
  rules[0]: QualifiedRule[0,12] block[5,12]
    prelude[0]: Colon[0,1] value=":"
    prelude[1]: Ident[1,5] value="root"
    declarations: Declaration[6,11] name="--a" name[6,9] value[10,11]
      value: Number[10,11] value=1 integer value[10,11]
  rules[1]: QualifiedRule[12,24] block[17,24]
    prelude[0]: Colon[12,13] value=":"
    prelude[1]: Ident[13,17] value="root"
    declarations: Declaration[18,23] name="--b" name[18,21] value[22,23]
      value: Number[22,23] value=2 integer value[22,23]
```

## prints {"mode":"beautify"}: code

```
:root {
  --a: 1;
}
:root {
  --b: 2;
}

```

## prints {"mode":"minify"}: code

```
:root{--a:1;--b:2}
```

## prints {"mode":"copy"}: code

```
:root{--a:1}:root{--b:2}
```
