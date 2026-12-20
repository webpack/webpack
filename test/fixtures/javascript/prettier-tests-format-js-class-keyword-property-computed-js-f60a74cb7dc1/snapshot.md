## tokenizes: tokens

```
class[0,5] name[6,7] {[8,9] [[12,13] name[13,16] ][16,17] ;[17,18] name[21,24] ([24,25] )[25,26] {[27,28] }[28,29] }[30,31] class[33,38] name[39,40] {[41,42] [[45,46] name[46,49] ][49,50] ;[50,51] name[54,57] ([57,58] name[58,59] )[59,60] {[61,62] }[62,63] }[64,65] end=66
```

## parses: tree

```
Program[0,66] sourceType="module"
  body[0]: ClassDeclaration[0,31]
    id: Identifier[6,7] name="B"
    body: ClassBody[8,31]
      body[0]: PropertyDefinition[12,18] computed
        key: Identifier[13,16] name="get"
      body[1]: MethodDefinition[21,29] kind="method"
        key: Identifier[21,24] name="foo"
        value: FunctionExpression[24,29]
          body: BlockStatement[27,29]
  body[1]: ClassDeclaration[33,65]
    id: Identifier[39,40] name="C"
    body: ClassBody[41,65]
      body[0]: PropertyDefinition[45,51] computed
        key: Identifier[46,49] name="set"
      body[1]: MethodDefinition[54,63] kind="method"
        key: Identifier[54,57] name="foo"
        value: FunctionExpression[57,63]
          params: Identifier[58,59] name="v"
          body: BlockStatement[61,63]
```

## prints {"mode":"beautify"}: code

```
class B {
  [get];
  foo() {}
}

class C {
  [set];
  foo(v) {}
}
```

## prints {"mode":"minify"}: code

```
class B{[get];foo(){}}class C{[set];foo(v){}}
```

## prints {"mode":"copy"}: code

```
class B {
  [get];
  foo() {}
}

class C {
  [set];
  foo(v) {}
}

```
