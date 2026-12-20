## tokenizes: tokens

```
name[0,5] =[6,7] {[8,9] comment[12,23|14,23|12,14]// name[26,37] :[37,38] +/-[39,40] num[40,41] }[42,43] ;[43,44] end=45
```

## parses: tree

```
Program[0,45] sourceType="module"
  body: ExpressionStatement[0,44]
    expression: AssignmentExpression[0,43] operator="="
      left: Identifier[0,5] name="state"
      right: ObjectExpression[8,43]
        properties: Property[26,41] kind="init"
          key: Identifier[26,37] name="hoverColumn"
          value: UnaryExpression[39,41] prefix operator="-"
            argument: Literal[40,41] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
state = {
  hoverColumn: -1,
};
```

## prints {"mode":"minify"}: code

```
state={hoverColumn:-1};
```

## prints {"mode":"copy"}: code

```
state = {
  // students
  hoverColumn: -1
};

```
