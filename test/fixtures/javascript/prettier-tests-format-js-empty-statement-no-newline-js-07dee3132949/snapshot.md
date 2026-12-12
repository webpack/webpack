## tokenizes: tokens

```
if[0,2] ([3,4] name[4,5] )[5,6] {[7,8] name[11,12] ;[12,13] ;[18,19] }[20,21] end=22
```

## parses: tree

```
Program[0,22] sourceType="module"
  body: IfStatement[0,21]
    test: Identifier[4,5] name="a"
    consequent: BlockStatement[7,21]
      body[0]: ExpressionStatement[11,13]
        expression: Identifier[11,12] name="b"
      body[1]: EmptyStatement[18,19]
```

## prints {"mode":"beautify"}: code

```
if (a) {
  b;
}
```

## prints {"mode":"minify"}: code

```
if(a){b}
```

## prints {"mode":"copy"}: code

```
if (a) {
  b;


  ;
}

```
