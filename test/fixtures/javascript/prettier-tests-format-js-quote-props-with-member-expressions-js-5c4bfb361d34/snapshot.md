## tokenizes: tokens

```
const[0,5] name[6,9] =[10,11] {[12,13] name[16,19] :[19,20] string[21,23|22,22]="" ,[23,24] [[27,28] name[28,31] .[31,32] name[32,35] ][35,36] :[36,37] string[38,40|39,39]="" }[41,42] ;[42,43] class[45,50] name[51,54] {[55,56] name[59,62] ([62,63] )[63,64] {[65,66] }[66,67] [[70,71] name[71,74] .[74,75] name[75,78] ][78,79] ([79,80] )[80,81] {[82,83] }[83,84] }[85,86] end=87
```

## parses: tree

```
Program[0,87] sourceType="module"
  body[0]: VariableDeclaration[0,43] kind="const"
    declarations: VariableDeclarator[6,42]
      id: Identifier[6,9] name="obj"
      init: ObjectExpression[12,42]
        properties[0]: Property[16,23] kind="init"
          key: Identifier[16,19] name="foo"
          value: Literal[21,23] raw="\"\""
        properties[1]: Property[27,40] computed kind="init"
          key: MemberExpression[28,35]
            object: Identifier[28,31] name="foo"
            property: Identifier[32,35] name="bar"
          value: Literal[38,40] raw="\"\""
  body[1]: ClassDeclaration[45,86]
    id: Identifier[51,54] name="Foo"
    body: ClassBody[55,86]
      body[0]: MethodDefinition[59,67] kind="method"
        key: Identifier[59,62] name="foo"
        value: FunctionExpression[62,67]
          body: BlockStatement[65,67]
      body[1]: MethodDefinition[70,84] computed kind="method"
        key: MemberExpression[71,78]
          object: Identifier[71,74] name="foo"
          property: Identifier[75,78] name="bar"
        value: FunctionExpression[79,84]
          body: BlockStatement[82,84]
```

## prints {"mode":"beautify"}: code

```
const obj = {
  foo: "",
  [foo.bar]: "",
};

class Foo {
  foo() {}
  [foo.bar]() {}
}
```

## prints {"mode":"minify"}: code

```
const obj={foo:"",[foo.bar]:""};class Foo{foo(){}[foo.bar](){}}
```

## prints {"mode":"copy"}: code

```
const obj = {
  foo: "",
  [foo.bar]: ""
};

class Foo {
  foo() {}
  [foo.bar]() {}
}

```
