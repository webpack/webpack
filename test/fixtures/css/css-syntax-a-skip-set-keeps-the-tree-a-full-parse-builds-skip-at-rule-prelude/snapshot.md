## tokenizes: tokens

```
at-keyword[0,2|1,2] whitespace[2,3] right-curly-bracket[3,4] whitespace[4,5] ident[5,6] semicolon[6,7] end=7
```

## parses: tree

```
Stylesheet[0,7]
  rules: AtRule[0,6] name="x" name[1,2]
    prelude[0]: Whitespace[2,3] value=" "
    prelude[1]: RightCurlyBracket[3,4] value="}"
    prelude[2]: Whitespace[4,5] value=" "
    prelude[3]: Ident[5,6] value="y"
```

## prints {"mode":"beautify"}: code

```
@x } y;

```

## prints {"mode":"minify"}: code

```
@x}y;
```

## prints {"visit":{"types":["AtRule","QualifiedRule","Declaration","Function"],"fields":["name","source","childCount"],"exit":false}}: visits

```
AtRule[0,6] name="x" source="@x } y" childCount=4
```

## prints {"skip":{"atRulePrelude":true},"visit":{"types":["AtRule","QualifiedRule","Declaration","Function"],"fields":["name","source","childCount"],"exit":false}}: visits

```
AtRule[0,6] name="x" source="@x } y" childCount=0
```

## prints {"mode":"copy"}: code

```
@x } y;
```
