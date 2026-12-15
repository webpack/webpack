## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] ident[8,12] whitespace[12,13] number[13,14]integer whitespace[14,15] number[15,16]integer whitespace[16,17] function[17,22|17,21] right-curly-bracket[22,23] end=23
```

## parses: tree

```
Stylesheet[0,23]
  rules: QualifiedRule[0,23] block[1,23]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,23] name="inset" name[2,7] value[8,23]
      value[0]: Ident[8,12] value="auto"
      value[1]: Whitespace[12,13] value=" "
      value[2]: Number[13,14] value=0 integer value[13,14]
      value[3]: Whitespace[14,15] value=" "
      value[4]: Number[15,16] value=0 integer value[15,16]
      value[5]: Whitespace[16,17] value=" "
      value[6]: Function[17,23] name="auto" name[17,21]
        value: RightCurlyBracket[22,23] value="}"
```

## prints {"mode":"beautify"}: code

```
a {
  inset: auto 0 0 auto(});
}

```

## prints {"mode":"minify"}: code

```
a{inset:auto 0 0 auto(})}
```

## prints {"mode":"minify","environment":{"browsers":["edge 18"]}}: code

```
a{inset:auto 0 0 auto(})}
```

## prints {"mode":"copy"}: code

```
a{inset:auto 0 0 auto(}
```
