## tokenizes: tokens

```
class[0,5] name[6,7] {[8,9] name[12,18] name[19,25] ;[25,26] name[29,32] ([32,33] )[33,34] {[35,36] }[36,37] }[38,39] class[41,46] name[47,48] {[49,50] name[53,59] name[60,66] =[67,68] num[69,70] ;[70,71] name[74,77] ([77,78] )[78,79] {[80,81] }[81,82] }[83,84] end=85
```

## parses: tree

```
Program[0,85] sourceType="module"
  body[0]: ClassDeclaration[0,39]
    id: Identifier[6,7] name="A"
    body: ClassBody[8,39]
      body[0]: PropertyDefinition[12,26] static
        key: Identifier[19,25] name="static"
      body[1]: MethodDefinition[29,37] kind="method"
        key: Identifier[29,32] name="foo"
        value: FunctionExpression[32,37]
          body: BlockStatement[35,37]
  body[1]: ClassDeclaration[41,84]
    id: Identifier[47,48] name="B"
    body: ClassBody[49,84]
      body[0]: PropertyDefinition[53,71] static
        key: Identifier[60,66] name="static"
        value: Literal[69,70] value=1 raw="1"
      body[1]: MethodDefinition[74,82] kind="method"
        key: Identifier[74,77] name="foo"
        value: FunctionExpression[77,82]
          body: BlockStatement[80,82]
```

## prints {"mode":"beautify"}: code

```
class A {
  static static;
  foo() {}
}

class B {
  static static=1;
  foo() {}
}
```

## prints {"mode":"minify"}: code

```
class A{static static;foo(){}}class B{static static=1;foo(){}}
```

## prints {"mode":"copy"}: code

```
class A {
  static static;
  foo() {}
}

class B {
  static static = 1;
  foo() {}
}

```
