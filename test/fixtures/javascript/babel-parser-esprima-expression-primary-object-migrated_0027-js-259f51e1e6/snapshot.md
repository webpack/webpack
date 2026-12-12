## tokenizes: tokens

```
name[0,1] =[2,3] {[4,5] string[5,16|6,15]="__proto__" :[16,17] num[18,19] }[20,21] end=21
```

## parses: tree

```
Program[0,21] sourceType="module"
  body: ExpressionStatement[0,21]
    expression: AssignmentExpression[0,21] operator="="
      left: Identifier[0,1] name="x"
      right: ObjectExpression[4,21]
        properties: Property[5,19] kind="init"
          key: Literal[5,16] value="__proto__" raw="\"__proto__\""
          value: Literal[18,19] value=2 raw="2"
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
x = {"__proto__": 2 }
```
