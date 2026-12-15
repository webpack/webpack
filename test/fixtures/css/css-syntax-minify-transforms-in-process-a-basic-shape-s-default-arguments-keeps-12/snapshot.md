## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,11] colon[11,12] function[12,20|12,19] ident[20,27] comma[27,28] number[28,29]integer whitespace[29,30] number[30,31]integer comma[31,32] dimension[32,35|32,33|33,35]integer whitespace[35,36] dimension[36,39|36,37|37,39]integer right-parenthesis[39,40] right-curly-bracket[40,41] end=41
```

## parses: tree

```
Stylesheet[0,41]
  rules: QualifiedRule[0,41] block[1,41]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,40] name="clip-path" name[2,11] value[12,40]
      value: Function[12,40] name="polygon" name[12,19]
        value[0]: Ident[20,27] value="evenodd"
        value[1]: Comma[27,28] value=","
        value[2]: Number[28,29] value=0 integer value[28,29]
        value[3]: Whitespace[29,30] value=" "
        value[4]: Number[30,31] value=0 integer value[30,31]
        value[5]: Comma[31,32] value=","
        value[6]: Dimension[32,35] name="px" value=1 integer name[33,35] value[32,33]
        value[7]: Whitespace[35,36] value=" "
        value[8]: Dimension[36,39] name="px" value=1 integer name[37,39] value[36,37]
```

## prints {"mode":"beautify"}: code

```
a {
  clip-path: polygon(evenodd, 0 0, 1px 1px);
}

```

## prints {"mode":"minify"}: code

```
a{clip-path:polygon(evenodd,0 0,1px 1px)}
```

## prints {"mode":"copy"}: code

```
a{clip-path:polygon(evenodd,0 0,1px 1px)}
```
