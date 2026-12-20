## tokenizes: tokens

```
class[0,5] name[6,7] {[8,9] name[12,15] ;[15,16] name[19,22] ([22,23] )[23,24] {[25,26] }[26,27] }[28,29] class[31,36] name[37,38] {[39,40] name[43,46] =[47,48] num[49,50] ;[50,51] name[54,57] ([57,58] )[58,59] {[60,61] }[61,62] }[63,64] end=65
```

## parses: tree

```
Program[0,65] sourceType="module"
  body[0]: ClassDeclaration[0,29]
    id: Identifier[6,7] name="A"
    body: ClassBody[8,29]
      body[0]: PropertyDefinition[12,16]
        key: Identifier[12,15] name="get"
      body[1]: MethodDefinition[19,27] kind="method"
        key: Identifier[19,22] name="foo"
        value: FunctionExpression[22,27]
          body: BlockStatement[25,27]
  body[1]: ClassDeclaration[31,64]
    id: Identifier[37,38] name="B"
    body: ClassBody[39,64]
      body[0]: PropertyDefinition[43,51]
        key: Identifier[43,46] name="get"
        value: Literal[49,50] value=1 raw="1"
      body[1]: MethodDefinition[54,62] kind="method"
        key: Identifier[54,57] name="foo"
        value: FunctionExpression[57,62]
          body: BlockStatement[60,62]
```

## prints {"mode":"beautify"}: code

```
class A {
  get;
  foo() {}
}

class B {
  get=1;
  foo() {}
}
```

## prints {"mode":"minify"}: code

```
class A{get;foo(){}}class B{get=1;foo(){}}
```

## prints {"mode":"copy"}: code

```
class A {
  get;
  foo() {}
}

class B {
  get = 1;
  foo() {}
}

```
