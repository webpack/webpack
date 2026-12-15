## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] warning[3,4]:newline-in-string bad-string[2,3|3,3] whitespace[3,4] right-curly-bracket[4,5] ident[5,6] left-curly-bracket[6,7] ident[7,12] colon[12,13] ident[13,16] right-curly-bracket[16,17] end=17
```

## parses: tree

```
Stylesheet[0,17]
  rules[0]: QualifiedRule[0,5] block[1,5]
    prelude: Ident[0,1] value="x"
  rules[1]: QualifiedRule[5,17] block[6,17]
    prelude: Ident[5,6] value="y"
    declarations: Declaration[7,16] name="color" name[7,12] value[13,16]
      value: Ident[13,16] value="red"
```

## parses: errors

```
warning[3,4]:newline-in-string warning[4,5]:unexpected-right-curly-bracket
```

## prints {"mode":"beautify"}: code

```
x {
  '
;
}
y {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
x{'
}y{color:red}
```

## prints {"mode":"minify","parseError":{"fixture":"parseError"},"check":{"fixture":"check"}}: check

```
{"parseError":[[["x{'\n}y{color:red}","newline-in-string",3,4,"warning"]],[["x{'\n}y{color:red}","unexpected-right-curly-bracket",4,5,"warning"]]]}
```

## prints {"mode":"minify","parseError":{"fixture":"parseError"},"check":{"fixture":"check"}}: code

```
x{'
}y{color:red}
```

## prints {"mode":"copy"}: code

```
x{'
}y{color:red}
```
