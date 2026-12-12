## tokenizes: tokens

```
name[0,1] =[2,3] {[4,5] name[6,7] =[8,9] num[10,11] }[12,13] =[14,15] name[16,17] ;[17,18] end=18
```

## parses: tree

```
Program[0,18] sourceType="module"
  body: ExpressionStatement[0,18]
    expression: AssignmentExpression[0,17] operator="="
      left: Identifier[0,1] name="x"
      right: AssignmentExpression[4,17] operator="="
        left: ObjectPattern[4,13]
          properties: Property[6,11] shorthand kind="init"
            key: Identifier[6,7] name="a"
            value: AssignmentPattern[6,11]
              left: Identifier[6,7] name="a"
              right: Literal[10,11] value=1 raw="1"
        right: Identifier[16,17] name="b"
```

## prints {"mode":"beautify"}: code

```
x = ({ a = 1 } = b);
```

## prints {"mode":"minify"}: code

```
x=({a=1}=b);
```

## prints {"mode":"copy"}: code

```
x = { a = 1 } = b;
```
