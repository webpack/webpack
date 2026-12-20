## tokenizes: tokens

```
name[0,6] .[6,7] name[7,31] ([31,32] {[32,33] }[33,34] ,[34,35] string[35,38|36,37]="x" )[38,39] ,[39,40] name[40,46] .[46,47] name[47,66] ([66,67] {[67,68] }[68,69] )[69,70] ,[70,71] name[71,77] .[77,78] name[78,84] ([84,85] {[85,86] }[86,87] )[87,88] end=88
```

## parses: tree

```
Program[0,88] sourceType="module"
  body: ExpressionStatement[0,88]
    expression: SequenceExpression[0,88]
      expressions[0]: CallExpression[0,39]
        callee: MemberExpression[0,31]
          object: Identifier[0,6] name="Object"
          property: Identifier[7,31] name="getOwnPropertyDescriptor"
        arguments[0]: ObjectExpression[32,34]
        arguments[1]: Literal[35,38] value="x" raw="\"x\""
      expressions[1]: CallExpression[40,70]
        callee: MemberExpression[40,66]
          object: Identifier[40,46] name="Object"
          property: Identifier[47,66] name="getOwnPropertyNames"
        arguments: ObjectExpression[67,69]
      expressions[2]: CallExpression[71,88]
        callee: MemberExpression[71,84]
          object: Identifier[71,77] name="Object"
          property: Identifier[78,84] name="create"
        arguments: ObjectExpression[85,87]
```

## prints {"mode":"beautify"}: code

```
Object.getOwnPropertyDescriptor({}, "x"),
Object.getOwnPropertyNames({}),
Object.create({});
```

## prints {"mode":"minify"}: code

```
Object.getOwnPropertyDescriptor({},"x"),Object.getOwnPropertyNames({}),Object.create({});
```

## prints {"mode":"copy"}: code

```
Object.getOwnPropertyDescriptor({},"x"),Object.getOwnPropertyNames({}),Object.create({})
```
