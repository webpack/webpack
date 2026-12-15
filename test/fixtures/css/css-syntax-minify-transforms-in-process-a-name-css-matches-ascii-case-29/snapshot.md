## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,11] colon[11,12] function[12,19|12,18] number[19,20]integer right-parenthesis[20,21] right-curly-bracket[21,22] end=22
```

## parses: tree

```
Stylesheet[0,22]
  rules: QualifiedRule[0,22] block[1,22]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,21] name="transform" name[2,11] value[12,21]
      value: Function[12,21] name="SCALEZ" name[12,18]
        value: Number[19,20] value=2 integer value[19,20]
```

## prints {"mode":"beautify"}: code

```
a {
  transform: scaleZ(2);
}

```

## prints {"mode":"minify"}: code

```
a{transform:scaleZ(2)}
```

## prints {"mode":"copy"}: code

```
a{transform:SCALEZ(2)}
```
