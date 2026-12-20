## tokenizes: tokens

```
colon[0,1] function[1,6|1,5] whitespace[6,8] ident[8,10] whitespace[10,11] comment[11,21|13,19|11,13]/* whitespace[21,22] right-parenthesis[22,23] left-curly-bracket[23,24] ident[24,29] colon[29,30] ident[30,33] right-curly-bracket[33,34] end=34
```

## parses: tree

```
Stylesheet[0,34]
  rules: QualifiedRule[0,34] block[23,34]
    prelude[0]: Colon[0,1] value=":"
    prelude[1]: Function[1,23] name="lang" name[1,5]
      value[0]: Whitespace[6,8] value="  "
      value[1]: Ident[8,10] value="en"
      value[2]: Whitespace[10,11] value=" "
      value[3]: Whitespace[21,22] value=" "
    declarations: Declaration[24,33] name="color" name[24,29] value[30,33]
      value: Ident[30,33] value="red"
```

## prints {"mode":"beautify"}: code

```
:lang(en /* test */ ) {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
:lang(en){color:red}
```

## prints {"mode":"copy"}: code

```
:lang(  en /* test */ ){color:red}
```
