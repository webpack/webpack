## tokenizes: tokens

```
class[1,6] name[7,8] {[9,10] name[13,17] comment[17,28|19,26|17,19]/* ([28,29] )[29,30] {[31,32] }[35,36] }[37,38] ;[38,39] ([42,43] {[43,44] name[47,51] comment[51,62|53,60|51,53]/* ([62,63] )[63,64] {[65,66] }[69,70] }[71,72] )[72,73] ;[73,74] end=75
```

## parses: tree

```
Program[0,75] sourceType="module"
  body[0]: ClassDeclaration[1,38]
    id: Identifier[7,8] name="C"
    body: ClassBody[9,38]
      body: MethodDefinition[13,36] kind="method"
        key: Identifier[13,17] name="name"
        value: FunctionExpression[28,36]
          body: BlockStatement[31,36]
  body[1]: EmptyStatement[38,39]
  body[2]: ExpressionStatement[42,74]
    expression: ObjectExpression[43,72]
      properties: Property[47,70] method kind="init"
        key: Identifier[47,51] name="name"
        value: FunctionExpression[62,70]
          body: BlockStatement[65,70]
```

## prints {"mode":"beautify"}: code

```
class C {
  name() {}
}

(
  {
    name() {}
  }
);
```

## prints {"mode":"minify"}: code

```
class C{name(){}}({name(){}});
```

## prints {"mode":"copy"}: code

```

class C {
  name/*comment*/() {
  }
};


({
  name/*comment*/() {
  }
});

```
