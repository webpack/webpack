## tokenizes: tokens

```
name[0,5] </>/<=/>=[5,6] name[6,7] </>/<=/>=[7,8] ([8,9] name[9,10] =[11,12] name[13,18] num[19,20] )[20,21] ;[21,22] end=23
```

## parses: tree

```
Program[0,23] sourceType="module"
  body: ExpressionStatement[0,22]
    expression: BinaryExpression[0,21] operator=">"
      left: BinaryExpression[0,7] operator="<"
        left: Identifier[0,5] name="async"
        right: Identifier[6,7] name="T"
      right: AssignmentExpression[9,20] operator="="
        left: Identifier[9,10] name="x"
        right: AwaitExpression[13,20]
          argument: Literal[19,20] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
async < T > (x = await 1);
```

## prints {"mode":"minify"}: code

```
async<T>(x=await 1);
```

## prints {"mode":"copy"}: code

```
async<T>(x = await 1);

```
