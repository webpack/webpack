## tokenizes: tokens

```
at-keyword[0,2|1,2] whitespace[2,3] right-curly-bracket[3,4] whitespace[4,5] ident[5,6] semicolon[6,7] whitespace[7,8] at-keyword[8,10|9,10] left-curly-bracket[10,11] right-curly-bracket[11,12] end=12
```

## parses: tree

```
Stylesheet[0,12]
  rules[0]: AtRule[0,6] name="x" name[1,2]
    prelude[0]: Whitespace[2,3] value=" "
    prelude[1]: RightCurlyBracket[3,4] value="}"
    prelude[2]: Whitespace[4,5] value=" "
    prelude[3]: Ident[5,6] value="y"
  rules[1]: AtRule[8,12] name="z" name[9,10] block[10,12]
```

## prints {"mode":"beautify"}: code

```
@x } y;
@z {
}

```

## prints {"mode":"minify"}: code

```
@x}y;@z{}
```

## parses {"entry":"parseAStylesheetsContents"}: tree

```
AtRule[0,6] name="x" name[1,2]
  prelude[0]: Whitespace[2,3] value=" "
  prelude[1]: RightCurlyBracket[3,4] value="}"
  prelude[2]: Whitespace[4,5] value=" "
  prelude[3]: Ident[5,6] value="y"
AtRule[8,12] name="z" name[9,10] block[10,12]
```

## prints {"mode":"copy"}: code

```
@x } y; @z{}
```
