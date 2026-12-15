## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,12] colon[12,13] function[13,29|13,28] ident[29,31] whitespace[31,32] percentage[32,35|32,34]integer whitespace[35,36] percentage[36,39|36,38]integer comma[39,40] ident[40,43] comma[43,44] ident[44,48] right-parenthesis[48,49] right-curly-bracket[49,50] end=50
```

## parses: tree

```
Stylesheet[0,50]
  rules: QualifiedRule[0,50] block[1,50]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,49] name="background" name[2,12] value[13,49]
      value: Function[13,49] name="radial-gradient" name[13,28]
        value[0]: Ident[29,31] value="at"
        value[1]: Whitespace[31,32] value=" "
        value[2]: Percentage[32,35] value=50 integer value[32,34]
        value[3]: Whitespace[35,36] value=" "
        value[4]: Percentage[36,39] value=50 integer value[36,38]
        value[5]: Comma[39,40] value=","
        value[6]: Ident[40,43] value="red"
        value[7]: Comma[43,44] value=","
        value[8]: Ident[44,48] value="blue"
```

## prints {"mode":"beautify"}: code

```
a {
  background: radial-gradient(at 50% 50%, red, blue);
}

```

## prints {"mode":"minify"}: code

```
a{background:radial-gradient(red,blue)}
```

## prints {"mode":"copy"}: code

```
a{background:radial-gradient(at 50% 50%,red,blue)}
```
