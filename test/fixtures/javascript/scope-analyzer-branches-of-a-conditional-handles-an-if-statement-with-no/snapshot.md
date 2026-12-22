## tokenizes: tokens

```
if[0,2] ([3,4] name[4,5] )[5,6] {[7,8] name[9,10] }[11,12] end=12
```

## parses: tree

```
Program[0,12] sourceType="module"
  body: IfStatement[0,12]
    test: Identifier[4,5] name="a"
    consequent: BlockStatement[7,12]
      body: ExpressionStatement[9,10]
        expression: Identifier[9,10] name="b"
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
if (a) { b }
```

## parses {"entry":"analyzeScope"}: scopes

```
#0 global Program@0
  #1 module Program@0
free: a 4#1, b 9#1
```
