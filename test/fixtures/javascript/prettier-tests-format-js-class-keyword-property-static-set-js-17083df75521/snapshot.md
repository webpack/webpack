## tokenizes: tokens

```
class[0,5] name[6,7] {[8,9] name[12,18] name[19,22] ;[22,23] name[26,29] ([29,30] name[30,31] )[31,32] {[33,34] }[34,35] }[36,37] class[39,44] name[45,46] {[47,48] name[51,57] name[58,61] =[62,63] num[64,65] ;[65,66] name[69,72] ([72,73] name[73,74] )[74,75] {[76,77] }[77,78] }[79,80] end=81
```

## parses: tree

```
Program[0,81] sourceType="module"
  body[0]: ClassDeclaration[0,37]
    id: Identifier[6,7] name="A"
    body: ClassBody[8,37]
      body[0]: PropertyDefinition[12,23] static
        key: Identifier[19,22] name="set"
      body[1]: MethodDefinition[26,35] kind="method"
        key: Identifier[26,29] name="foo"
        value: FunctionExpression[29,35]
          params: Identifier[30,31] name="v"
          body: BlockStatement[33,35]
  body[1]: ClassDeclaration[39,80]
    id: Identifier[45,46] name="B"
    body: ClassBody[47,80]
      body[0]: PropertyDefinition[51,66] static
        key: Identifier[58,61] name="set"
        value: Literal[64,65] value=1 raw="1"
      body[1]: MethodDefinition[69,78] kind="method"
        key: Identifier[69,72] name="foo"
        value: FunctionExpression[72,78]
          params: Identifier[73,74] name="v"
          body: BlockStatement[76,78]
```

## prints {"mode":"beautify"}: code

```
class A {
  static set;
  foo(v) {}
}

class B {
  static set=1;
  foo(v) {}
}
```

## prints {"mode":"minify"}: code

```
class A{static set;foo(v){}}class B{static set=1;foo(v){}}
```

## prints {"mode":"copy"}: code

```
class A {
  static set;
  foo(v) {}
}

class B {
  static set = 1;
  foo(v) {}
}

```
