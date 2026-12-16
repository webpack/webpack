## tokenizes: tokens

```
class[0,5] name[6,7] {[8,9] name[12,18] name[19,22] ;[22,23] name[26,29] ([29,30] )[30,31] {[32,33] }[33,34] }[35,36] class[38,43] name[44,45] {[46,47] name[50,56] name[57,60] =[61,62] num[63,64] ;[64,65] name[68,71] ([71,72] )[72,73] {[74,75] }[75,76] }[77,78] end=79
```

## parses: tree

```
Program[0,79] sourceType="module"
  body[0]: ClassDeclaration[0,36]
    id: Identifier[6,7] name="A"
    body: ClassBody[8,36]
      body[0]: PropertyDefinition[12,23] static
        key: Identifier[19,22] name="get"
      body[1]: MethodDefinition[26,34] kind="method"
        key: Identifier[26,29] name="foo"
        value: FunctionExpression[29,34]
          body: BlockStatement[32,34]
  body[1]: ClassDeclaration[38,78]
    id: Identifier[44,45] name="B"
    body: ClassBody[46,78]
      body[0]: PropertyDefinition[50,65] static
        key: Identifier[57,60] name="get"
        value: Literal[63,64] value=1 raw="1"
      body[1]: MethodDefinition[68,76] kind="method"
        key: Identifier[68,71] name="foo"
        value: FunctionExpression[71,76]
          body: BlockStatement[74,76]
```

## prints {"mode":"beautify"}: code

```
class A {
  static get;
  foo() {}
}

class B {
  static get=1;
  foo() {}
}
```

## prints {"mode":"minify"}: code

```
class A{static get;foo(){}}class B{static get=1;foo(){}}
```

## prints {"mode":"copy"}: code

```
class A {
  static get;
  foo() {}
}

class B {
  static get = 1;
  foo() {}
}

```
