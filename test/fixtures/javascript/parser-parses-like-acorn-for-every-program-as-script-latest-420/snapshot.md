## tokenizes: tokens

```
name[0,1] =[2,3] {[4,5] if[6,13]="if" error[6,13]:invalid-escaped-reserved-word end=6
```

## parses: tree

```
Program[0,27] sourceType="module"
  body: ExpressionStatement[0,27]
    expression: AssignmentExpression[0,26] operator="="
      left: Identifier[0,1] name="x"
      right: MemberExpression[4,26]
        object: ObjectExpression[4,18]
          properties: Property[6,16] kind="init"
            key: Identifier[6,13] name="if"
            value: Literal[15,16] value=1 raw="1"
        property: Identifier[19,26] name="if"
```

## prints {"mode":"beautify"}: code

```
x = { if: 1 }.if;
```

## prints {"mode":"minify"}: code

```
x={if:1}.if;
```

## prints {"mode":"copy"}: code

```
x = { i\u0066: 1 }.i\u0066;
```
