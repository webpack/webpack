## tokenizes: tokens

```
name[0,1] =[2,3] {[4,5] string[6,14|7,13]="method" ([14,15] )[15,16] {[17,18] }[19,20] }[21,22] end=23
```

## parses: tree

```
Program[0,23] sourceType="module"
  body: ExpressionStatement[0,22]
    expression: AssignmentExpression[0,22] operator="="
      left: Identifier[0,1] name="x"
      right: ObjectExpression[4,22]
        properties: Property[6,20] method kind="init"
          key: Literal[6,14] value="method" raw="'method'"
          value: FunctionExpression[14,20]
            body: BlockStatement[17,20]
```

## prints {"mode":"beautify"}: code

```
x = { method() {} };
```

## prints {"mode":"minify"}: code

```
x={method(){}};
```

## prints {"mode":"copy"}: code

```
x = { 'method'() { } }

```
