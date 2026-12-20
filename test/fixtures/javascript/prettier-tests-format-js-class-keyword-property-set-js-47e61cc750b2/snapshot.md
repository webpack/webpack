## tokenizes: tokens

```
class[0,5] name[6,7] {[8,9] name[12,15] ;[15,16] name[19,22] ([22,23] name[23,24] )[24,25] {[26,27] }[27,28] }[29,30] class[32,37] name[38,39] {[40,41] name[44,47] =[48,49] num[50,51] ;[51,52] name[55,58] ([58,59] name[59,60] )[60,61] {[62,63] }[63,64] }[65,66] end=67
```

## parses: tree

```
Program[0,67] sourceType="module"
  body[0]: ClassDeclaration[0,30]
    id: Identifier[6,7] name="A"
    body: ClassBody[8,30]
      body[0]: PropertyDefinition[12,16]
        key: Identifier[12,15] name="set"
      body[1]: MethodDefinition[19,28] kind="method"
        key: Identifier[19,22] name="foo"
        value: FunctionExpression[22,28]
          params: Identifier[23,24] name="v"
          body: BlockStatement[26,28]
  body[1]: ClassDeclaration[32,66]
    id: Identifier[38,39] name="B"
    body: ClassBody[40,66]
      body[0]: PropertyDefinition[44,52]
        key: Identifier[44,47] name="set"
        value: Literal[50,51] value=1 raw="1"
      body[1]: MethodDefinition[55,64] kind="method"
        key: Identifier[55,58] name="foo"
        value: FunctionExpression[58,64]
          params: Identifier[59,60] name="v"
          body: BlockStatement[62,64]
```

## prints {"mode":"beautify"}: code

```
class A {
  set;
  foo(v) {}
}

class B {
  set=1;
  foo(v) {}
}
```

## prints {"mode":"minify"}: code

```
class A{set;foo(v){}}class B{set=1;foo(v){}}
```

## prints {"mode":"copy"}: code

```
class A {
  set;
  foo(v) {}
}

class B {
  set = 1;
  foo(v) {}
}

```
