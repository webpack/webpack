## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,12] colon[12,13] number[13,14]integer whitespace[14,15] number[15,16]integer whitespace[16,17] number[17,18]integer whitespace[18,19] dimension[19,22|19,20|20,22]integer whitespace[22,23] function[23,27|23,26] function[27,31|27,30] ident[31,34] right-parenthesis[34,35] right-parenthesis[35,36] ident[36,41] right-curly-bracket[41,42] end=42
```

## parses: tree

```
Stylesheet[0,42]
  rules: QualifiedRule[0,42] block[1,42]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,41] name="box-shadow" name[2,12] value[13,41]
      value[0]: Number[13,14] value=0 integer value[13,14]
      value[1]: Whitespace[14,15] value=" "
      value[2]: Number[15,16] value=0 integer value[15,16]
      value[3]: Whitespace[16,17] value=" "
      value[4]: Number[17,18] value=0 integer value[17,18]
      value[5]: Whitespace[18,19] value=" "
      value[6]: Dimension[19,22] name="px" value=2 integer name[20,22] value[19,20]
      value[7]: Whitespace[22,23] value=" "
      value[8]: Function[23,36] name="rgb" name[23,26]
        value: Function[27,35] name="var" name[27,30]
          value: Ident[31,34] value="--p"
      value[9]: Ident[36,41] value="inset"
```

## prints {"mode":"beautify"}: code

```
a {
  box-shadow: 0 0 0 2px rgb(var(--p))inset;
}

```

## prints {"mode":"minify"}: code

```
a{box-shadow:0 0 0 2px rgb(var(--p))inset}
```

## prints {"mode":"copy"}: code

```
a{box-shadow:0 0 0 2px rgb(var(--p))inset}
```
