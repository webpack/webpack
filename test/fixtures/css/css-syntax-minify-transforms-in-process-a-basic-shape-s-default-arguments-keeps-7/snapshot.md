## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,11] colon[11,12] function[12,17|12,16] ident[17,22] whitespace[22,23] number[23,24]integer right-parenthesis[24,25] right-curly-bracket[25,26] end=26
```

## parses: tree

```
Stylesheet[0,26]
  rules: QualifiedRule[0,26] block[1,26]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,25] name="clip-path" name[2,11] value[12,25]
      value: Function[12,25] name="rect" name[12,16]
        value[0]: Ident[17,22] value="round"
        value[1]: Whitespace[22,23] value=" "
        value[2]: Number[23,24] value=0 integer value[23,24]
```

## prints {"mode":"beautify"}: code

```
a {
  clip-path: rect(round 0);
}

```

## prints {"mode":"minify"}: code

```
a{clip-path:rect(round 0)}
```

## prints {"mode":"copy"}: code

```
a{clip-path:rect(round 0)}
```
