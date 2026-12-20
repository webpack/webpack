## tokenizes: tokens

```
class[0,5] name[6,7] {[8,9] name[9,15] name[16,27] ([27,28] )[28,29] {[29,30] }[30,31] name[32,38] name[39,50] ([50,51] )[51,52] {[52,53] }[53,54] }[54,55] end=56
```

## parses: tree

```
Program[0,56] sourceType="module"
  body: ClassDeclaration[0,55]
    id: Identifier[6,7] name="A"
    body: ClassBody[8,55]
      body[0]: MethodDefinition[9,31] static kind="method"
        key: Identifier[16,27] name="constructor"
        value: FunctionExpression[27,31]
          body: BlockStatement[29,31]
      body[1]: MethodDefinition[32,54] static kind="method"
        key: Identifier[39,50] name="constructor"
        value: FunctionExpression[50,54]
          body: BlockStatement[52,54]
```

## prints {"mode":"beautify"}: code

```
class A {
  static constructor() {}
  static constructor() {}
}
```

## prints {"mode":"minify"}: code

```
class A{static constructor(){}static constructor(){}}
```

## prints {"mode":"copy"}: code

```
class A {static constructor(){} static constructor(){}}

```
