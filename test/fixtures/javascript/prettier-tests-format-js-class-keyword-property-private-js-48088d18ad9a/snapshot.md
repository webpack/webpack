## tokenizes: tokens

```
class[0,5] name[6,7] {[8,9] privateId[12,19|13,19]="static" ;[19,20] name[23,26] ([26,27] )[27,28] {[29,30] }[30,31] }[32,33] class[35,40] name[41,42] {[43,44] privateId[47,51|48,51]="get" ;[51,52] name[55,58] ([58,59] )[59,60] {[61,62] }[62,63] }[64,65] class[67,72] name[73,74] {[75,76] privateId[79,83|80,83]="set" ;[83,84] name[87,90] ([90,91] name[91,92] )[92,93] {[94,95] }[95,96] }[97,98] end=99
```

## parses: tree

```
Program[0,99] sourceType="module"
  body[0]: ClassDeclaration[0,33]
    id: Identifier[6,7] name="A"
    body: ClassBody[8,33]
      body[0]: PropertyDefinition[12,20]
        key: PrivateIdentifier[12,19] name="static"
      body[1]: MethodDefinition[23,31] kind="method"
        key: Identifier[23,26] name="foo"
        value: FunctionExpression[26,31]
          body: BlockStatement[29,31]
  body[1]: ClassDeclaration[35,65]
    id: Identifier[41,42] name="B"
    body: ClassBody[43,65]
      body[0]: PropertyDefinition[47,52]
        key: PrivateIdentifier[47,51] name="get"
      body[1]: MethodDefinition[55,63] kind="method"
        key: Identifier[55,58] name="foo"
        value: FunctionExpression[58,63]
          body: BlockStatement[61,63]
  body[2]: ClassDeclaration[67,98]
    id: Identifier[73,74] name="C"
    body: ClassBody[75,98]
      body[0]: PropertyDefinition[79,84]
        key: PrivateIdentifier[79,83] name="set"
      body[1]: MethodDefinition[87,96] kind="method"
        key: Identifier[87,90] name="foo"
        value: FunctionExpression[90,96]
          params: Identifier[91,92] name="v"
          body: BlockStatement[94,96]
```

## prints {"mode":"beautify"}: code

```
class A {
  #static;
  foo() {}
}

class B {
  #get;
  foo() {}
}

class C {
  #set;
  foo(v) {}
}
```

## prints {"mode":"minify"}: code

```
class A{#static;foo(){}}class B{#get;foo(){}}class C{#set;foo(v){}}
```

## prints {"mode":"copy"}: code

```
class A {
  #static;
  foo() {}
}

class B {
  #get;
  foo() {}
}

class C {
  #set;
  foo(v) {}
}

```
