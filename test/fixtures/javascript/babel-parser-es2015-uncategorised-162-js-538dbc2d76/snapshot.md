## tokenizes: tokens

```
name[0,1] =[2,3] {[4,5] name[6,7] ([7,8] name[8,9] =[9,10] num[10,11] )[11,12] {[13,14] }[14,15] }[16,17] end=17
```

## parses: tree

```
Program[0,17] sourceType="module"
  body: ExpressionStatement[0,17]
    expression: AssignmentExpression[0,17] operator="="
      left: Identifier[0,1] name="x"
      right: ObjectExpression[4,17]
        properties: Property[6,15] method kind="init"
          key: Identifier[6,7] name="f"
          value: FunctionExpression[7,15]
            params: AssignmentPattern[8,11]
              left: Identifier[8,9] name="a"
              right: Literal[10,11] value=1 raw="1"
            body: BlockStatement[13,15]
```

## prints {"mode":"beautify"}: code

```
x = { f(a = 1) {} };
```

## prints {"mode":"minify"}: code

```
x={f(a=1){}};
```

## prints {"mode":"copy"}: code

```
x = { f(a=1) {} }
```
