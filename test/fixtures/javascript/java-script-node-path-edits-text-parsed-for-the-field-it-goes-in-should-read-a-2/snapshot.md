## tokenizes: tokens

```
class[0,5] name[6,7] extends[8,15] name[16,17] {[17,18] name[18,29] ([29,30] )[30,31] {[31,32] name[32,33] }[33,34] name[34,35] ([35,36] )[36,37] {[37,38] name[38,39] }[39,40] }[40,41] end=41
```

## parses: tree

```
Program[0,41] sourceType="module"
  body: ClassDeclaration[0,41]
    id: Identifier[6,7] name="A"
    superClass: Identifier[16,17] name="B"
    body: ClassBody[17,41]
      body[0]: MethodDefinition[18,34] kind="constructor"
        key: Identifier[18,29] name="constructor"
        value: FunctionExpression[29,34]
          body: BlockStatement[31,34]
            body: ExpressionStatement[32,33]
              expression: Identifier[32,33] name="a"
      body[1]: MethodDefinition[34,40] kind="method"
        key: Identifier[34,35] name="m"
        value: FunctionExpression[35,40]
          body: BlockStatement[37,40]
            body: ExpressionStatement[38,39]
              expression: Identifier[38,39] name="a"
```

## prints {"mode":"beautify"}: code

```
class A extends B {
  constructor() {
    a;
  }
  m() {
    a;
  }
}
```

## prints {"mode":"minify"}: code

```
class A extends B{constructor(){a}m(){a}}
```

## prints {"mode":"copy"}: code

```
class A extends B{constructor(){a}m(){a}}
```

## prints {"mode":"minify","sourceType":"module","format":{"ecma":2020},"visit":{"types":["Identifier"],"exit":false,"at":[{"type":"Identifier","name":"a","do":"replace","with":"super.m()"}]}}: code

```
class A extends B{constructor(){super.m()}m(){super.m()}}
```

## prints {"mode":"minify","sourceType":"module","format":{"ecma":2020},"visit":{"types":["Identifier"],"exit":false,"at":[{"type":"Identifier","name":"a","do":"replace","with":"super.m()"}]}}: visits

```
Identifier[6,7]
Identifier[16,17]
Identifier[18,29]
Identifier[32,33] !replace
Identifier[32,32]
Identifier[34,35]
Identifier[38,39] !replace
Identifier[38,38]
```
