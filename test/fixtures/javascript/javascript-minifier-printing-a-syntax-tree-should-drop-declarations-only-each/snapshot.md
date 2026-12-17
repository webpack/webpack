## tokenizes: tokens

```
([0,1] function[1,9] ([9,10] )[10,11] {[11,12] class[12,17] name[18,19] {[19,20] name[20,21] ([21,22] )[22,23] {[23,24] return[24,30] new[31,34] name[35,36] }[36,37] }[37,38] class[39,44] name[45,46] {[46,47] name[47,48] ([48,49] )[49,50] {[50,51] return[51,57] new[58,61] name[62,63] }[63,64] }[64,65] name[66,67] ([67,68] )[68,69] }[69,70] )[70,71] ([71,72] )[72,73] end=73
```

## parses: tree

```
Program[0,73] sourceType="module"
  body: ExpressionStatement[0,73]
    expression: CallExpression[0,73]
      callee: FunctionExpression[1,70]
        body: BlockStatement[11,70]
          body[0]: ClassDeclaration[12,38]
            id: Identifier[18,19] name="A"
            body: ClassBody[19,38]
              body: MethodDefinition[20,37] kind="method"
                key: Identifier[20,21] name="m"
                value: FunctionExpression[21,37]
                  body: BlockStatement[23,37]
                    body: ReturnStatement[24,36]
                      argument: NewExpression[31,36]
                        callee: Identifier[35,36] name="B"
          body[1]: ClassDeclaration[39,65]
            id: Identifier[45,46] name="B"
            body: ClassBody[46,65]
              body: MethodDefinition[47,64] kind="method"
                key: Identifier[47,48] name="m"
                value: FunctionExpression[48,64]
                  body: BlockStatement[50,64]
                    body: ReturnStatement[51,63]
                      argument: NewExpression[58,63]
                        callee: Identifier[62,63] name="A"
          body[2]: ExpressionStatement[66,69]
            expression: CallExpression[66,69]
              callee: Identifier[66,67] name="g"
```

## prints {"mode":"beautify"}: code

```
(
  function () {
    class A {
      m() {
        return new B();
      }
    }
    class B {
      m() {
        return new A();
      }
    }
    g();
  }
)();
```

## prints {"mode":"minify"}: code

```
(function(){class A{m(){return new B}}class B{m(){return new A}}g()})();
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
g();
```

## prints {"mode":"copy"}: code

```
(function(){class A{m(){return new B}} class B{m(){return new A}} g()})()
```
