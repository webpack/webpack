## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,5] colon[5,6] ident[6,11] comment[11,15|13,13|11,13]/* ident[15,16] right-curly-bracket[16,17] end=17
```

## parses: tree

```
Stylesheet[0,17]
  rules: QualifiedRule[0,17] block[1,17]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,16] name="--x" name[2,5] value[6,16]
      value[0]: Ident[6,11] value="1"
      value[1]: Ident[15,16] value="c"
```

## prints {"mode":"beautify"}: code

```
"a {\n  --x: \\31\r\n/**/c;\n}\n"
```

## prints {"mode":"minify"}: code

```
"a{--x:\\31\r\n c}"
```

## prints {"mode":"copy"}: code

```
"a{--x:\\31\r\n/**/c}"
```
