## tokenizes: tokens

```
if[0,2] ([2,3] {[3,4] }[4,5] ?[5,6] name[6,7] :[7,8] name[8,9] )[9,10] ;[10,11] else[11,15] ;[15,16] end=16
```

## parses: tree

```
Program[0,16] sourceType="module"
  body: IfStatement[0,16]
    test: ConditionalExpression[3,9]
      test: ObjectExpression[3,5]
      consequent: Identifier[6,7] name="x"
      alternate: Identifier[8,9] name="y"
    consequent: EmptyStatement[10,11]
    alternate: EmptyStatement[15,16]
```

## prints {"mode":"beautify"}: code

```
if ({} ? x : y) ; else ;
```

## prints {"mode":"minify"}: code

```
if({}?x:y);else;
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
x;
```

## prints {"mode":"copy"}: code

```
if({}?x:y);else;
```
