## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] ident[4,5] right-curly-bracket[5,6] ident[6,7] left-curly-bracket[7,8] ident[8,9] colon[9,10] error[57,57]:eof-in-string string[10,57|11,57] end=57
```

## parses: tree

```
Stylesheet[0,57]
  rules[0]: QualifiedRule[0,6] block[1,6]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,5] name="b" name[2,3] value[4,5]
      value: Ident[4,5] value="c"
  rules[1]: QualifiedRule[6,57] block[7,57]
    prelude: Ident[6,7] value="a"
    declarations: Declaration[8,57] name="b" name[8,9] value[10,57]
      value: String[10,57] value="x\n{b:c}a{color:hsl(from red calc(1turn) s l)}" value[11,57]
```

## parses: errors

```
error[57,57]:eof-in-string
```

## prints {"mode":"beautify"}: code

```
a {
  b: c;
}
a {
  b: "x\a{b:c}a{color:hsl(from red calc(1turn) s l)}";
}

```

## prints {"mode":"minify"}: code

```
a{b:c}a{b:"x\a{b:c}a{color:hsl(from red calc(1turn) s l)}"}
```

## prints {"environment":{"browsers":["ie 9"]},"mode":"minify"}: code

```
a{b:c}a{b:"x\a{b:c}a{color:hsl(from red calc(1turn) s l)}"}
```

## prints {"mode":"copy"}: code

```
a{b:c}a{b:"x\a{b:c}a{color:hsl(from red calc(1turn) s l)}
```
