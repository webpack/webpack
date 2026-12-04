## tokenizes: tokens

```
comment[0,111|2,111|0,2]// name[112,117] +/-[118,119] num[120,121] ;[121,122] import[123,129] .[129,130] name[130,134] ([134,135] string[135,147|136,146]="./foo.json" )[147,148] ;[148,149] end=150
```

## parses: tree

```
Program[0,150] sourceType="module"
  body[0]: ExpressionStatement[112,122]
    expression: AwaitExpression[112,121]
      argument: UnaryExpression[118,121] prefix operator="+"
        argument: Literal[120,121] value=0 raw="0"
  body[1]: ExpressionStatement[123,149]
    expression: CallExpression[123,148]
      callee: MetaProperty[123,134]
        meta: Identifier[123,129] name="import"
        property: Identifier[130,134] name="sync"
      arguments: Literal[135,147] value="./foo.json" raw="\"./foo.json\""
```

## parses: errors

```
warning[130,134]:unsupported-meta-property
```

## prints {"mode":"minify"}: code

```
throws: The only valid meta property for import is 'import.meta' (3:7)
```

## parses {"entry":"parseProgram","options":{"sourceType":"script"}}: tree

```
Program[0,150] sourceType="script"
  body[0]: ExpressionStatement[112,122]
    expression: BinaryExpression[112,121] operator="+"
      left: Identifier[112,117] name="await"
      right: Literal[120,121] value=0 raw="0"
  body[1]: ExpressionStatement[123,149]
    expression: CallExpression[123,148]
      callee: MetaProperty[123,134]
        meta: Identifier[123,129] name="import"
        property: Identifier[130,134] name="sync"
      arguments: Literal[135,147] value="./foo.json" raw="\"./foo.json\""
```
