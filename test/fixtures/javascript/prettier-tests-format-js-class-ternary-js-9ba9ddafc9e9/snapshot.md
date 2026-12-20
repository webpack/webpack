## tokenizes: tokens

```
if[0,2] ([3,4] num[4,5] )[5,6] ([7,8] class[8,13] {[14,15] }[15,16] )[16,17] ?[18,19] num[20,21] :[22,23] num[24,25] ;[25,26] end=27
```

## parses: tree

```
Program[0,27] sourceType="module"
  body: IfStatement[0,26]
    test: Literal[4,5] value=1 raw="1"
    consequent: ExpressionStatement[7,26]
      expression: ConditionalExpression[7,25]
        test: ClassExpression[8,16]
          body: ClassBody[14,16]
        consequent: Literal[20,21] value=1 raw="1"
        alternate: Literal[24,25] value=2 raw="2"
```

## prints {"mode":"beautify"}: code

```
if (1) (class {}) ? 1 : 2;
```

## prints {"mode":"minify"}: code

```
if(1)(class{})?1:2;
```

## prints {"mode":"copy"}: code

```
if (1) (class {}) ? 1 : 2;

```
