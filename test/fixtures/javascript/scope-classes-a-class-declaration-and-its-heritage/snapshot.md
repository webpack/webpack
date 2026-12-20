## tokenizes: tokens

```
class[0,5] name[6,13] extends[14,21] name[22,26] {[27,28] name[29,40] ([40,41] )[41,42] {[43,44] }[44,45] }[46,47] new[48,51] name[52,59] ([59,60] )[60,61] ;[61,62] end=62
```

## parses: tree

```
Program[0,62] sourceType="module"
  body[0]: ClassDeclaration[0,47]
    id: Identifier[6,13] name="Derived"
    superClass: Identifier[22,26] name="Base"
    body: ClassBody[27,47]
      body: MethodDefinition[29,45] kind="constructor"
        key: Identifier[29,40] name="constructor"
        value: FunctionExpression[40,45]
          body: BlockStatement[43,45]
  body[1]: ExpressionStatement[48,62]
    expression: NewExpression[48,61]
      callee: Identifier[52,59] name="Derived"
```

## prints {"mode":"beautify"}: code

```
class Derived extends Base {
  constructor() {}
}
new Derived();
```

## prints {"mode":"minify"}: code

```
class Derived extends Base{constructor(){}}new Derived;
```

## prints {"mode":"copy"}: code

```
class Derived extends Base { constructor() {} } new Derived();
```
