## tokenizes: tokens

```
class[0,5] name[6,7] {[8,9] name[12,18] ;[18,19] name[22,25] ([25,26] )[26,27] {[28,29] }[29,30] ;[30,31] }[32,33] class[35,40] name[41,42] {[43,44] name[47,53] =[54,55] num[56,57] ;[57,58] name[61,64] ([64,65] )[65,66] {[67,68] }[68,69] ;[69,70] }[71,72] end=73
```

## parses: tree

```
Program[0,73] sourceType="module"
  body[0]: ClassDeclaration[0,33]
    id: Identifier[6,7] name="A"
    body: ClassBody[8,33]
      body[0]: PropertyDefinition[12,19]
        key: Identifier[12,18] name="static"
      body[1]: MethodDefinition[22,30] kind="method"
        key: Identifier[22,25] name="foo"
        value: FunctionExpression[25,30]
          body: BlockStatement[28,30]
  body[1]: ClassDeclaration[35,72]
    id: Identifier[41,42] name="B"
    body: ClassBody[43,72]
      body[0]: PropertyDefinition[47,58]
        key: Identifier[47,53] name="static"
        value: Literal[56,57] value=1 raw="1"
      body[1]: MethodDefinition[61,69] kind="method"
        key: Identifier[61,64] name="foo"
        value: FunctionExpression[64,69]
          body: BlockStatement[67,69]
```

## prints {"mode":"beautify"}: code

```
class A {
  static;
  foo() {}
}

class B {
  static=1;
  foo() {}
}
```

## prints {"mode":"minify"}: code

```
class A{static;foo(){}}class B{static=1;foo(){}}
```

## prints {"mode":"copy"}: code

```
class A {
  static;
  foo() {};
}

class B {
  static = 1;
  foo() {};
}

```
