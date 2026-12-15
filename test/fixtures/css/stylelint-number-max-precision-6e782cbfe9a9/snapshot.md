## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,9] colon[9,10] whitespace[10,11] function[11,17|11,16] function[17,22|17,21] number[22,23]integer right-parenthesis[23,24] whitespace[24,25] number[25,30]number right-parenthesis[30,31] semicolon[31,32] whitespace[32,33] right-curly-bracket[33,34] end=34
```

## parses: tree

```
Stylesheet[0,34]
  rules: QualifiedRule[0,34] block[2,34]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,31] name="color" name[4,9] value[11,31]
      value: Function[11,31] name="three" name[11,16]
        value[0]: Function[17,24] name="zero" name[17,21]
          value: Number[22,23] value=0 integer value[22,23]
        value[1]: Whitespace[24,25] value=" "
        value[2]: Number[25,30] value=3.333 value[25,30]
```

## prints {"mode":"beautify"}: code

```
a {
  color: three(zero(0) 3.333);
}

```

## prints {"mode":"minify"}: code

```
a{color:three(zero(0) 3.333)}
```

## prints {"mode":"copy"}: code

```
a { color: three(zero(0) 3.333); }
```
