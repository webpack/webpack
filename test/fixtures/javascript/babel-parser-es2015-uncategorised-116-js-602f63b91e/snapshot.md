## tokenizes: tokens

```
class[0,5] name[6,7] extends[8,15] name[16,17] {[18,19] name[20,26] name[27,30] name[31,34] ([34,35] )[35,36] {[37,38] }[38,39] }[39,40] end=40
```

## parses: tree

```
Program[0,40] sourceType="module"
  body: ClassDeclaration[0,40]
    id: Identifier[6,7] name="A"
    superClass: Identifier[16,17] name="B"
    body: ClassBody[18,40]
      body: MethodDefinition[20,39] static kind="get"
        key: Identifier[31,34] name="foo"
        value: FunctionExpression[34,39]
          body: BlockStatement[37,39]
```

## prints {"mode":"beautify"}: code

```
class A extends B {
  static get foo() {}
}
```

## prints {"mode":"minify"}: code

```
class A extends B{static get foo(){}}
```

## prints {"mode":"copy"}: code

```
class A extends B { static get foo() {}}
```
