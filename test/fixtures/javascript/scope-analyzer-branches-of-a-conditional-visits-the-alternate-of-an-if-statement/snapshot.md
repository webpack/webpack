## tokenizes: tokens

```
if[0,2] ([3,4] name[4,5] )[5,6] {[7,8] name[9,10] }[11,12] else[13,17] {[18,19] name[20,21] }[22,23] end=23
```

## parses: tree

```
Program[0,23] sourceType="module"
  body: IfStatement[0,23]
    test: Identifier[4,5] name="a"
    consequent: BlockStatement[7,12]
      body: ExpressionStatement[9,10]
        expression: Identifier[9,10] name="b"
    alternate: BlockStatement[18,23]
      body: ExpressionStatement[20,21]
        expression: Identifier[20,21] name="c"
```

## prints {"mode":"beautify"}: code

```
if (a) {
  b;
} else {
  c;
}
```

## prints {"mode":"minify"}: code

```
if(a){b}else{c}
```

## prints {"mode":"copy"}: code

```
if (a) { b } else { c }
```

## parses {"entry":"analyzeScope"}: scopes

```
#0 global Program@0
  #1 module Program@0
free: a 4#1, b 9#1, c 20#1
```
