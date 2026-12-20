## tokenizes: tokens

```
ident[0,1] colon[1,2] function[2,6|2,5] ident[6,9] right-parenthesis[9,10] left-curly-bracket[10,11] ident[11,16] colon[16,17] ident[17,20] right-curly-bracket[20,21] end=21
```

## parses: tree

```
Stylesheet[0,21]
  rules: QualifiedRule[0,21] block[10,21]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Colon[1,2] value=":"
    prelude[2]: Function[2,10] name="dir" name[2,5]
      value: Ident[6,9] value="rtl"
    declarations: Declaration[11,20] name="color" name[11,16] value[17,20]
      value: Ident[17,20] value="red"
```

## prints {"mode":"beautify"}: code

```
a:dir(rtl) {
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

## prints {"mode":"minify","environment":{"browsers":["chrome 130"]},"transforms":{"rewriteDirSelector":true}}: code

```
a:dir(rtl){color:red}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 80"]}}: code

```
a:dir(rtl){color:red}
```

## prints {"mode":"copy"}: code

```
a:dir(rtl){color:red}
```
