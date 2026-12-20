## tokenizes: tokens

```
name[0,1] =[2,3] {[4,5] name[6,15] :[15,16] num[17,18] }[19,20] end=20
```

## parses: tree

```
Program[0,20] sourceType="module"
  body: ExpressionStatement[0,20]
    expression: AssignmentExpression[0,20] operator="="
      left: Identifier[0,1] name="x"
      right: ObjectExpression[4,20]
        properties: Property[6,18] kind="init"
          key: Identifier[6,15] name="__proto__"
          value: Literal[17,18] value=2 raw="2"
```

## prints {"mode":"beautify"}: code

```
x = { __proto__: 2 };
```

## prints {"mode":"minify"}: code

```
x={__proto__:2};
```

## prints {"mode":"copy"}: code

```
x = { __proto__: 2 }
```
