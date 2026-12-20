## tokenizes: tokens

```
name[0,1] =[2,3] ([4,5] )[5,6] =>[7,9] ([10,11] {[11,12] }[12,13] =[14,15] this[16,20] )[20,21] ;[21,22] end=23
```

## parses: tree

```
Program[0,23] sourceType="module"
  body: ExpressionStatement[0,22]
    expression: AssignmentExpression[0,21] operator="="
      left: Identifier[0,1] name="a"
      right: ArrowFunctionExpression[4,21] expression
        body: AssignmentExpression[11,20] operator="="
          left: ObjectPattern[11,13]
          right: ThisExpression[16,20]
```

## prints {"mode":"beautify"}: code

```
a = () => ({} = this);
```

## prints {"mode":"minify"}: code

```
a=()=>({}=this);
```

## prints {"mode":"copy"}: code

```
a = () => ({} = this);

```
