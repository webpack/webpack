## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] function[8,12|8,11] number[12,15]integer whitespace[15,16] percentage[16,19|16,18]integer whitespace[19,20] percentage[20,23|20,22]integer right-parenthesis[23,24] right-curly-bracket[24,25] end=25
```

## parses: tree

```
Stylesheet[0,25]
  rules: QualifiedRule[0,25] block[1,25]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,24] name="color" name[2,7] value[8,24]
      value: Function[8,24] name="hwb" name[8,11]
        value[0]: Number[12,15] value=120 integer value[12,15]
        value[1]: Whitespace[15,16] value=" "
        value[2]: Percentage[16,19] value=20 integer value[16,18]
        value[3]: Whitespace[19,20] value=" "
        value[4]: Percentage[20,23] value=30 integer value[20,22]
```

## prints {"mode":"beautify"}: code

```
a {
  color: hwb(120 20% 30%);
}

```

## prints {"mode":"minify"}: code

```
a{color:hwb(120 20% 30%)}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 100"]}}: code

```
a{color:#33b333;color:hwb(120 20% 30%)}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 105"]}}: code

```
a{color:hwb(120 20% 30%)}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 101"]}}: code

```
a{color:hwb(120 20% 30%)}
```

## prints {"mode":"copy"}: code

```
a{color:hwb(120 20% 30%)}
```
