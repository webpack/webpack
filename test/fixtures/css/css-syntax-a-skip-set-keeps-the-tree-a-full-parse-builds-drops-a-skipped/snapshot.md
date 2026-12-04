## tokenizes: tokens

```
ident[0,1] colon[1,2] whitespace[2,3] function[3,5|3,4] function[5,7|5,6] number[7,8]integer right-parenthesis[8,9] whitespace[9,10] left-parenthesis[10,11] number[11,12]integer right-parenthesis[12,13] whitespace[13,14] number[14,15]integer right-parenthesis[15,16] end=16
```

## parses: tree

```
Stylesheet[0,16]
```

## parses: errors

```
error[16,16]:eof-in-qualified-rule
```

## parses {"entry":"SourceProcessor","options":{"as":"block-contents"},"visit":{"types":["AtRule","QualifiedRule","Declaration","Function"],"fields":["name","source","childCount"],"exit":false}}: visits

```
Declaration[0,16] name="p" source="p: f(g(1) (2) 3)" childCount=1
Function[3,16] name="f" source="f(g(1) (2) 3)" childCount=5
Function[5,9] name="g" source="g(1)" childCount=1
```

## parses {"entry":"SourceProcessor","options":{"as":"block-contents","skip":{"types":["Function"]}},"visit":{"types":["AtRule","QualifiedRule","Declaration","Function"],"fields":["name","source","childCount"],"exit":false}}: visits

```
Declaration[0,16] name="p" source="p: f(g(1) (2) 3)" childCount=0
```

## parses {"entry":"SourceProcessor","options":{"as":"block-contents","skip":{"types":["SimpleBlock"]}},"visit":{"types":["AtRule","QualifiedRule","Declaration","Function"],"fields":["name","source","childCount"],"exit":false}}: visits

```
Declaration[0,16] name="p" source="p: f(g(1) (2) 3)" childCount=1
Function[3,16] name="f" source="f(g(1) (2) 3)" childCount=4
Function[5,9] name="g" source="g(1)" childCount=1
```
