## tokenizes: tokens

```
([0,1] function[1,9] ([9,10] )[10,11] {[11,12] class[12,17] name[18,19] {[19,20] name[20,21] ([21,22] )[22,23] {[23,24] class[24,29] name[30,31] {[31,32] name[32,33] ([33,34] )[34,35] {[35,36] return[36,42] name[43,44] }[44,45] }[45,46] return[47,53] new[54,57] name[58,59] }[59,60] }[60,61] name[62,63] ([63,64] name[64,65] )[65,66] }[66,67] )[67,68] ([68,69] )[69,70] end=70
```

## parses: tree

```
Program[0,70] sourceType="module"
  body: ExpressionStatement[0,70]
    expression: CallExpression[0,70]
      callee: FunctionExpression[1,67]
        body: BlockStatement[11,67]
          body[0]: ClassDeclaration[12,61]
            id: Identifier[18,19] name="A"
            body: ClassBody[19,61]
              body: MethodDefinition[20,60] kind="method"
                key: Identifier[20,21] name="m"
                value: FunctionExpression[21,60]
                  body: BlockStatement[23,60]
                    body[0]: ClassDeclaration[24,46]
                      id: Identifier[30,31] name="B"
                      body: ClassBody[31,46]
                        body: MethodDefinition[32,45] kind="method"
                          key: Identifier[32,33] name="n"
                          value: FunctionExpression[33,45]
                            body: BlockStatement[35,45]
                              body: ReturnStatement[36,44]
                                argument: Identifier[43,44] name="A"
                    body[1]: ReturnStatement[47,59]
                      argument: NewExpression[54,59]
                        callee: Identifier[58,59] name="B"
          body[1]: ExpressionStatement[62,66]
            expression: CallExpression[62,66]
              callee: Identifier[62,63] name="g"
              arguments: Identifier[64,65] name="A"
```

## prints {"mode":"beautify"}: code

```
(
  function () {
    class A {
      m() {
        class B {
          n() {
            return A;
          }
        }
        return new B();
      }
    }
    g(A);
  }
)();
```

## prints {"mode":"minify"}: code

```
(function(){class A{m(){class B{n(){return A}}return new B}}g(A)})();
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
g(class A{m(){return new class{n(){return A}}}});
```

## prints {"mode":"copy"}: code

```
(function(){class A{m(){class B{n(){return A}} return new B}} g(A)})()
```
