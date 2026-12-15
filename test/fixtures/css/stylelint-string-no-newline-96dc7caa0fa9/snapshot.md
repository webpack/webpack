## tokenizes: tokens

```
ident[0,1] left-square-bracket[1,2] ident[2,6] delim[6,7] delim[7,8] string[8,19|9,18] right-square-bracket[19,20] whitespace[20,21] left-curly-bracket[21,22] whitespace[22,23] ident[23,30] colon[30,31] whitespace[31,32] ident[32,37] semicolon[37,38] whitespace[38,39] right-curly-bracket[39,40] end=40
```

## parses: tree

```
length 470, sha256 48c654b31509107b
Stylesheet[0,40]
  rules: QualifiedRule[0,40] block[21,40]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: SimpleBlock[1,20] value="["
      value[0]: Ident[2,6] value="href"
      value[1]: Deli
…
String[8,19] value="onetwo" value[9,18]
    prelude[2]: Whitespace[20,21] value=" "
    declarations: Declaration[23,37] name="display" name[23,30] value[32,37]
      value: Ident[32,37] value="block"
```

## prints {"mode":"beautify"}: code

```
"a[href^=\"one\\\r\ntwo\"] {\n  display: block;\n}\n"
```

## prints {"mode":"minify"}: code

```
"a[href^=\"one\\\r\ntwo\"]{display:block}"
```

## prints {"mode":"copy"}: code

```
"a[href^='one\\\r\ntwo'] { display: block; }"
```
