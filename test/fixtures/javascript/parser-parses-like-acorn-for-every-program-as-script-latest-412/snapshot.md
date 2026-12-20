## tokenizes: tokens

```
name[0,1] =[2,3] {[4,5] name[6,12]="a" :[12,13] num[14,15] }[16,17] ;[17,18] end=18
```

## parses: tree

```
Program[0,18] sourceType="module"
  body: ExpressionStatement[0,18]
    expression: AssignmentExpression[0,17] operator="="
      left: Identifier[0,1] name="x"
      right: ObjectExpression[4,17]
        properties: Property[6,15] kind="init"
          key: Identifier[6,12] name="a"
          value: Literal[14,15] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
x = { a: 1 };
```

## prints {"mode":"minify"}: code

```
x={a:1};
```

## prints {"mode":"copy"}: code

```
x = { \u0061: 1 };
```
