## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,9] colon[9,10] whitespace[10,11] function[11,17|11,16] hash[17,21|18,21] whitespace[21,22] function[22,24|22,23] percentage[24,27|24,26]integer right-parenthesis[27,28] right-parenthesis[28,29] whitespace[29,30] right-curly-bracket[30,31] end=31
```

## parses: tree

```
Stylesheet[0,31]
  rules: QualifiedRule[0,31] block[2,31]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,30] name="color" name[4,9] value[11,29]
      value: Function[11,29] name="color" name[11,16]
        value[0]: Hash[17,21] value="000" name[18,21]
        value[1]: Whitespace[21,22] value=" "
        value[2]: Function[22,28] name="a" name[22,23]
          value: Percentage[24,27] value=50 integer value[24,26]
```

## prints {"mode":"beautify"}: code

```
a {
  color: color(#000 a(50%));
}

```

## prints {"mode":"minify"}: code

```
a{color:color(#000 a(50%))}
```

## prints {"mode":"copy"}: code

```
a { color: color(#000 a(50%)) }
```
