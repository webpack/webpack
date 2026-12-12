## tokenizes: tokens

```
class[0,5] name[6,7] {[8,9] name[9,20] ([20,21] )[21,22] {[22,23] }[23,24] }[24,25] end=26
```

## parses: tree

```
Program[0,26] sourceType="module"
  body: ClassDeclaration[0,25]
    id: Identifier[6,7] name="A"
    body: ClassBody[8,25]
      body: MethodDefinition[9,24] kind="constructor"
        key: Identifier[9,20] name="constructor"
        value: FunctionExpression[20,24]
          body: BlockStatement[22,24]
```

## prints {"mode":"beautify"}: code

```
class A {
  constructor() {}
}
```

## prints {"mode":"minify"}: code

```
class A{constructor(){}}
```

## prints {"mode":"copy"}: code

```
class A {constructor(){}}

```
