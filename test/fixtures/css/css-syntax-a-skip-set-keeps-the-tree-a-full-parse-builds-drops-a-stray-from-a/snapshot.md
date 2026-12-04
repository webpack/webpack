## tokenizes: tokens

```
ident[0,1] colon[1,2] whitespace[2,3] ident[3,4] whitespace[4,5] right-curly-bracket[5,6] whitespace[6,7] ident[7,8] end=8
```

## parses: tree

```
Stylesheet[0,8]
```

## parses: errors

```
warning[5,6]:unexpected-right-curly-bracket error[8,8]:eof-in-qualified-rule
```

## parses {"entry":"SourceProcessor","options":{"as":"block-contents"},"visit":{"types":["AtRule","QualifiedRule","Declaration","Function"],"fields":["name","source","childCount"],"exit":false}}: visits

```
Declaration[0,8] name="p" source="p: a } b" childCount=5
```

## parses {"entry":"SourceProcessor","options":{"as":"block-contents","skip":{"types":["RightCurlyBracket"]}},"visit":{"types":["AtRule","QualifiedRule","Declaration","Function"],"fields":["name","source","childCount"],"exit":false}}: visits

```
Declaration[0,8] name="p" source="p: a } b" childCount=4
```
