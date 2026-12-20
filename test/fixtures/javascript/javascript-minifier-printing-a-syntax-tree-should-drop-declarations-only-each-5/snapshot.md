## tokenizes: tokens

```
([0,1] function[1,9] ([9,10] )[10,11] {[11,12] class[12,17] name[18,19] {[19,20] name[20,26] {[26,27] name[27,28] ([28,29] )[29,30] }[30,31] }[31,32] class[33,38] name[39,40] {[40,41] [[41,42] name[42,43] ([43,44] )[44,45] ][45,46] ([46,47] )[47,48] {[48,49] }[49,50] }[50,51] name[52,53] ([53,54] )[54,55] }[55,56] )[56,57] ([57,58] )[58,59] end=59
```

## parses: tree

```
Program[0,59] sourceType="module"
  body: ExpressionStatement[0,59]
    expression: CallExpression[0,59]
      callee: FunctionExpression[1,56]
        body: BlockStatement[11,56]
          body[0]: ClassDeclaration[12,32]
            id: Identifier[18,19] name="A"
            body: ClassBody[19,32]
              body: StaticBlock[20,31]
                body: ExpressionStatement[27,30]
                  expression: CallExpression[27,30]
                    callee: Identifier[27,28] name="h"
          body[1]: ClassDeclaration[33,51]
            id: Identifier[39,40] name="B"
            body: ClassBody[40,51]
              body: MethodDefinition[41,50] computed kind="method"
                key: CallExpression[42,45]
                  callee: Identifier[42,43] name="h"
                value: FunctionExpression[46,50]
                  body: BlockStatement[48,50]
          body[2]: ExpressionStatement[52,55]
            expression: CallExpression[52,55]
              callee: Identifier[52,53] name="g"
```

## prints {"mode":"beautify"}: code

```
(
  function () {
    class A {
      static {
        h();
      }
    }
    class B {
      [h()]() {}
    }
    g();
  }
)();
```

## prints {"mode":"minify"}: code

```
(function(){class A{static{h()}}class B{[h()](){}}g()})();
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
{h();class B{[h()](){}}g()}
```

## prints {"mode":"copy"}: code

```
(function(){class A{static{h()}} class B{[h()](){}} g()})()
```
