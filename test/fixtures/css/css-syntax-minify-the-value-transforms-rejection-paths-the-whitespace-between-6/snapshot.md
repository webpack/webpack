## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,11] colon[11,12] function[12,18|12,17] number[18,21]number right-parenthesis[21,22] whitespace[22,23] function[23,34|23,33] dimension[34,40|34,37|37,40]number right-parenthesis[40,41] whitespace[41,42] function[42,49|42,48] dimension[49,54|49,51|51,54]integer right-parenthesis[54,55] right-curly-bracket[55,56] end=56
```

## parses: tree

```
Stylesheet[0,56]
  rules: QualifiedRule[0,56] block[1,56]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,55] name="transform" name[2,11] value[12,55]
      value[0]: Function[12,22] name="scale" name[12,17]
        value: Number[18,21] value=0.85 value[18,21]
      value[1]: Whitespace[22,23] value=" "
      value[2]: Function[23,41] name="translateY" name[23,33]
        value: Dimension[34,40] name="rem" value=-0.5 name[37,40] value[34,37]
      value[3]: Whitespace[41,42] value=" "
      value[4]: Function[42,55] name="rotate" name[42,48]
        value: Dimension[49,54] name="deg" value=45 integer name[51,54] value[49,51]
```

## prints {"mode":"beautify"}: code

```
a {
  transform: scale(0.85) translateY(-0.5rem) rotate(45deg);
}

```

## prints {"mode":"minify"}: code

```
a{transform:scale(.85)translateY(-.5rem)rotate(45deg)}
```

## prints {"mode":"copy"}: code

```
a{transform:scale(.85) translateY(-.5rem) rotate(45deg)}
```
