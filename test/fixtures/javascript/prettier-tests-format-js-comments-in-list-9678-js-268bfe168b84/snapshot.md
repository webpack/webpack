## tokenizes: tokens

```
class[0,5] name[6,9] {[10,11] name[16,27] ([27,28] comment[37,40|39,40|37,39]// comment[49,52|51,52|49,51]// )[57,58] {[58,59] }[59,60] name[66,72] ([72,73] comment[82,85|84,85|82,84]// comment[94,97|96,97|94,96]// )[102,103] {[103,104] }[104,105] name[111,114] name[115,121] ([121,122] comment[131,134|133,134|131,133]// comment[143,146|145,146|143,145]// )[151,152] {[152,153] }[153,154] }[155,156] end=157
```

## parses: tree

```
Program[0,157] sourceType="module"
  body: ClassDeclaration[0,156]
    id: Identifier[6,9] name="C11"
    body: ClassBody[10,156]
      body[0]: MethodDefinition[16,60] kind="constructor"
        key: Identifier[16,27] name="constructor"
        value: FunctionExpression[27,60]
          body: BlockStatement[58,60]
      body[1]: MethodDefinition[66,105] kind="method"
        key: Identifier[66,72] name="method"
        value: FunctionExpression[72,105]
          body: BlockStatement[103,105]
      body[2]: MethodDefinition[111,154] kind="get"
        key: Identifier[115,121] name="getter"
        value: FunctionExpression[121,154]
          body: BlockStatement[152,154]
```

## prints {"mode":"beautify"}: code

```
class C11 {
  constructor() {}
  method() {}
  get getter() {}
}
```

## prints {"mode":"minify"}: code

```
class C11{constructor(){}method(){}get getter(){}}
```

## prints {"mode":"copy"}: code

```
class C11 {
    constructor(
        //a
        //b
    ){}

    method(
        //a
        //b
    ){}

    get getter(
        //a
        //b
    ){}
}

```
