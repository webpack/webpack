## tokenizes: tokens

```
([0,1] function[1,9] ([9,10] )[10,11] {[11,12] class[12,17] name[18,19] {[19,20] name[20,21] ([21,22] )[22,23] {[23,24] return[24,30] new[31,34] name[35,36] }[36,37] }[37,38] class[39,44] name[45,46] {[46,47] name[47,48] ([48,49] )[49,50] {[50,51] return[51,57] new[58,61] name[62,63] }[63,64] }[64,65] class[66,71] name[72,73] {[73,74] name[74,75] ([75,76] )[76,77] {[77,78] return[78,84] new[85,88] name[89,90] }[90,91] }[91,92] class[93,98] name[99,100] {[100,101] name[101,102] ([102,103] )[103,104] {[104,105] return[105,111] new[112,115] name[116,117] }[117,118] }[118,119] name[120,121] ([121,122] name[122,123] )[123,124] }[124,125] )[125,126] ([126,127] )[127,128] end=128
```

## parses: tree

```
Program[0,128] sourceType="module"
  body: ExpressionStatement[0,128]
    expression: CallExpression[0,128]
      callee: FunctionExpression[1,125]
        body: BlockStatement[11,125]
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
          body[2]: ClassDeclaration[66,92]
            id: Identifier[72,73] name="C"
            body: ClassBody[73,92]
              body: MethodDefinition[74,91] kind="method"
                key: Identifier[74,75] name="m"
                value: FunctionExpression[75,91]
                  body: BlockStatement[77,91]
                    body: ReturnStatement[78,90]
                      argument: NewExpression[85,90]
                        callee: Identifier[89,90] name="D"
          body[3]: ClassDeclaration[93,119]
            id: Identifier[99,100] name="D"
            body: ClassBody[100,119]
              body: MethodDefinition[101,118] kind="method"
                key: Identifier[101,102] name="m"
                value: FunctionExpression[102,118]
                  body: BlockStatement[104,118]
                    body: ReturnStatement[105,117]
                      argument: NewExpression[112,117]
                        callee: Identifier[116,117] name="C"
          body[4]: ExpressionStatement[120,124]
            expression: CallExpression[120,124]
              callee: Identifier[120,121] name="g"
              arguments: Identifier[122,123] name="A"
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
    class C {
      m() {
        return new D();
      }
    }
    class D {
      m() {
        return new C();
      }
    }
    g(A);
  }
)();
```

## prints {"mode":"minify"}: code

```
(function(){class A{m(){return new B}}class B{m(){return new A}}class C{m(){return new D}}class D{m(){return new C}}g(A)})();
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
{class A{m(){return new B}}class B{m(){return new A}}g(A)}
```

## prints {"mode":"copy"}: code

```
(function(){class A{m(){return new B}} class B{m(){return new A}} class C{m(){return new D}} class D{m(){return new C}} g(A)})()
```
