## tokenizes: tokens

```
class[5,10] name[11,18] extends[19,26] name[27,31] {[32,33] name[39,50] ([50,51] )[51,52] {[53,54] }[60,61] }[66,67] new[72,75] name[76,83] ([83,84] )[84,85] ;[85,86] end=90
```

## parses: tree

```
Program[0,90] sourceType="module"
  body[0]: ClassDeclaration[5,67]
    id: Identifier[11,18] name="Derived"
    superClass: Identifier[27,31] name="Base"
    body: ClassBody[32,67]
      body: MethodDefinition[39,61] kind="constructor"
        key: Identifier[39,50] name="constructor"
        value: FunctionExpression[50,61]
          body: BlockStatement[53,61]
  body[1]: ExpressionStatement[72,86]
    expression: NewExpression[72,85]
      callee: Identifier[76,83] name="Derived"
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

				class Derived extends Base {
					constructor() {
					}
				}
				new Derived();
			
```
