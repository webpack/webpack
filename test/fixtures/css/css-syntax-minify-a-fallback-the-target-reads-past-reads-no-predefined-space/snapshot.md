## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] ident[8,11] semicolon[11,12] ident[12,17] colon[17,18] function[18,24|18,23] ident[24,34] whitespace[34,35] number[35,36]integer whitespace[36,37] number[37,38]integer whitespace[38,39] number[39,40]integer right-parenthesis[40,41] right-curly-bracket[41,42] end=42
```

## parses: tree

```
Stylesheet[0,42]
  rules: QualifiedRule[0,42] block[1,42]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,11] name="color" name[2,7] value[8,11]
      value: Ident[8,11] value="red"
    declarations[1]: Declaration[12,41] name="color" name[12,17] value[18,41]
      value: Function[18,41] name="color" name[18,23]
        value[0]: Ident[24,34] value="display-p3"
        value[1]: Whitespace[34,35] value=" "
        value[2]: Number[35,36] value=1 integer value[35,36]
        value[3]: Whitespace[36,37] value=" "
        value[4]: Number[37,38] value=0 integer value[37,38]
        value[5]: Whitespace[38,39] value=" "
        value[6]: Number[39,40] value=0 integer value[39,40]
```

## prints {"mode":"beautify"}: code

```
a {
  color: red;
  color: color(display-p3 1 0 0);
}

```

## prints {"mode":"minify"}: code

```
a{color:red;color:color(display-p3 1 0 0)}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
a{color:red;color:color(display-p3 1 0 0)}
```

## prints {"mode":"copy"}: code

```
a{color:red;color:color(display-p3 1 0 0)}
```
