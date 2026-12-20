## tokenizes: tokens

```
if[0,2] ([3,4] true[4,8] )[8,9] name[10,14] ([14,15] )[15,16] ;[16,17] else[18,22] ;[22,23] end=24
```

## parses: tree

```
Program[0,24] sourceType="module"
  body: IfStatement[0,23]
    test: Literal[4,8] value=true raw="true"
    consequent: ExpressionStatement[10,17]
      expression: CallExpression[10,16]
        callee: Identifier[10,14] name="that"
    alternate: EmptyStatement[22,23]
```

## prints {"mode":"beautify"}: code

```
if (true) that(); else ;
```

## prints {"mode":"minify"}: code

```
if(true)that();else;
```

## prints {"mode":"copy"}: code

```
if (true) that(); else;

```
