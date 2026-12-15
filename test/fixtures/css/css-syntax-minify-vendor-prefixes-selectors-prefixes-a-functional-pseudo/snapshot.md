## tokenizes: tokens

```
colon[0,1] function[1,5|1,4] ident[5,8] right-parenthesis[8,9] left-curly-bracket[9,10] ident[10,15] colon[15,16] ident[16,19] right-curly-bracket[19,20] end=20
```

## parses: tree

```
Stylesheet[0,20]
  rules: QualifiedRule[0,20] block[9,20]
    prelude[0]: Colon[0,1] value=":"
    prelude[1]: Function[1,9] name="dir" name[1,4]
      value: Ident[5,8] value="rtl"
    declarations: Declaration[10,19] name="color" name[10,15] value[16,19]
      value: Ident[16,19] value="red"
```

## prints {"mode":"beautify"}: code

```
:dir(rtl) {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
:dir(rtl){color:red}
```

## prints {"mode":"minify","environment":{"browsers":["firefox 40"]}}: code

```
:-moz-dir(rtl){color:red}:dir(rtl){color:red}
```

## prints {"mode":"copy"}: code

```
:dir(rtl){color:red}
```
