## tokenizes: tokens

```
([0,1] function[1,9] ([9,10] )[10,11] {[11,12] class[12,17] name[18,19] {[19,20] name[20,21] ([21,22] )[22,23] {[23,24] return[24,30] name[31,32] }[32,33] }[33,34] name[34,38] ([38,39] name[39,40] )[40,41] ;[41,42] var[42,45] name[46,47] =[47,48] num[48,49] ;[49,50] name[50,57] .[57,58] name[58,61] ([61,62] new[62,65] name[66,67] ([67,68] )[68,69] .[69,70] name[70,71] ([71,72] )[72,73] )[73,74] }[74,75] )[75,76] ([76,77] )[77,78] end=78
```

## parses: tree

```
Program[0,78] sourceType="module"
  body: ExpressionStatement[0,78]
    expression: CallExpression[0,78]
      callee: FunctionExpression[1,75]
        body: BlockStatement[11,75]
          body[0]: ClassDeclaration[12,34]
            id: Identifier[18,19] name="C"
            body: ClassBody[19,34]
              body: MethodDefinition[20,33] kind="method"
                key: Identifier[20,21] name="m"
                value: FunctionExpression[21,33]
                  body: BlockStatement[23,33]
                    body: ReturnStatement[24,32]
                      argument: Identifier[31,32] name="A"
          body[1]: ExpressionStatement[34,42]
            expression: CallExpression[34,41]
              callee: Identifier[34,38] name="init"
              arguments: Identifier[39,40] name="C"
          body[2]: VariableDeclaration[42,50] kind="var"
            declarations: VariableDeclarator[46,49]
              id: Identifier[46,47] name="A"
              init: Literal[48,49] value=4 raw="4"
          body[3]: ExpressionStatement[50,74]
            expression: CallExpression[50,74]
              callee: MemberExpression[50,61]
                object: Identifier[50,57] name="console"
                property: Identifier[58,61] name="log"
              arguments: CallExpression[62,73]
                callee: MemberExpression[62,71]
                  object: NewExpression[62,69]
                    callee: Identifier[66,67] name="C"
                  property: Identifier[70,71] name="m"
```

## prints {"mode":"beautify"}: code

```
(
  function () {
    class C {
      m() {
        return A;
      }
    }
    init(C);
    var A = 4;
    console.log((new C()).m());
  }
)();
```

## prints {"mode":"minify"}: code

```
(function(){class C{m(){return A}}init(C);var A=4;console.log((new C).m())})();
```

## prints {"mode":"copy"}: code

```
(function(){class C{m(){return A}}init(C);var A=4;console.log(new C().m())})()
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
!function(){class C{m(){return A}}init(C);var A=4;console.log((new C).m())}();
```
