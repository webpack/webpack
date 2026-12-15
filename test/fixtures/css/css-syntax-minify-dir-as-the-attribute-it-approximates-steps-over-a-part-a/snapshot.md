## tokenizes: tokens

```
ident[0,1] colon[1,2] comment[2,6|4,4|2,4]/* function[6,10|6,9] ident[10,13] right-parenthesis[13,14] left-curly-bracket[14,15] ident[15,20] colon[20,21] ident[21,24] right-curly-bracket[24,25] end=25
```

## parses: tree

```
Stylesheet[0,25]
  rules: QualifiedRule[0,25] block[14,25]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Colon[1,2] value=":"
    prelude[2]: Function[6,14] name="dir" name[6,9]
      value: Ident[10,13] value="rtl"
    declarations: Declaration[15,24] name="color" name[15,20] value[21,24]
      value: Ident[21,24] value="red"
```

## prints {"mode":"beautify"}: code

```
a:/**/dir(rtl) {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
a:dir(rtl){color:red}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 80"]},"transforms":{"rewriteDirSelector":true}}: code

```
a[dir=rtl]{color:red}
```

## prints {"mode":"copy"}: code

```
a:/**/dir(rtl){color:red}
```
