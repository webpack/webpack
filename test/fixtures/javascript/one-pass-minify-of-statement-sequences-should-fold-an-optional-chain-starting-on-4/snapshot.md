## tokenizes: tokens

```
name[0,1] =[1,2] comment[2,9|4,7|2,4]/* null[9,13] ?.[13,15] name[15,16] end=16
```

## parses: tree

```
Program[0,16] sourceType="module"
  body: ExpressionStatement[0,16]
    expression: AssignmentExpression[0,16] operator="="
      left: Identifier[0,1] name="x"
      right: ChainExpression[9,16]
        expression: MemberExpression[9,16] optional
          object: Literal[9,13] raw="null"
          property: Identifier[15,16] name="a"
```

## prints {"mode":"beautify"}: code

```
x = null?.a;
```

## prints {"mode":"minify"}: code

```
x=null?.a;
```

## prints {"mode":"minify","format":{"comments":"all"}}: code

```
x=/* c */null?.a;
```

## prints {"mode":"copy"}: code

```
x=/* c */null?.a
```
