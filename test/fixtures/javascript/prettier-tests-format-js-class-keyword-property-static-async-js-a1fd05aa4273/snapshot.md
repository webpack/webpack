## tokenizes: tokens

```
class[0,5] name[6,7] {[8,9] name[12,18] name[19,24] ;[24,25] name[28,31] ([31,32] )[32,33] {[34,35] }[35,36] }[37,38] class[40,45] name[46,47] {[48,49] name[52,58] name[59,64] =[65,66] num[67,68] ;[68,69] name[72,75] ([75,76] )[76,77] {[78,79] }[79,80] }[81,82] end=83
```

## parses: tree

```
Program[0,83] sourceType="module"
  body[0]: ClassDeclaration[0,38]
    id: Identifier[6,7] name="A"
    body: ClassBody[8,38]
      body[0]: PropertyDefinition[12,25] static
        key: Identifier[19,24] name="async"
      body[1]: MethodDefinition[28,36] kind="method"
        key: Identifier[28,31] name="foo"
        value: FunctionExpression[31,36]
          body: BlockStatement[34,36]
  body[1]: ClassDeclaration[40,82]
    id: Identifier[46,47] name="B"
    body: ClassBody[48,82]
      body[0]: PropertyDefinition[52,69] static
        key: Identifier[59,64] name="async"
        value: Literal[67,68] value=1 raw="1"
      body[1]: MethodDefinition[72,80] kind="method"
        key: Identifier[72,75] name="foo"
        value: FunctionExpression[75,80]
          body: BlockStatement[78,80]
```

## prints {"mode":"beautify"}: code

```
class A {
  static async;
  foo() {}
}

class B {
  static async=1;
  foo() {}
}
```

## prints {"mode":"minify"}: code

```
class A{static async;foo(){}}class B{static async=1;foo(){}}
```

## prints {"mode":"copy"}: code

```
class A {
  static async;
  foo() {}
}

class B {
  static async = 1;
  foo() {}
}

```
