## tokenizes: tokens

```
([0,1] ([1,2] )[2,3] =>[3,5] {[5,6] class[6,11] name[12,13] {[13,14] name[14,15] ([15,16] )[16,17] {[17,18] return[18,24] num[25,26] }[26,27] name[27,30] name[31,32] ([32,33] )[33,34] {[34,35] return[35,41] num[42,43] }[43,44] name[44,50] name[51,52] ([52,53] )[53,54] {[54,55] return[55,61] num[62,63] }[63,64] }[64,65] name[65,66] ([66,67] name[67,68] ,[68,69] {[69,70] name[70,71] ([71,72] )[72,73] {[73,74] return[74,80] num[81,82] }[82,83] ,[83,84] name[84,87] name[88,89] ([89,90] )[90,91] {[91,92] return[92,98] num[99,100] }[100,101] }[101,102] )[102,103] }[103,104] )[104,105] ([105,106] )[106,107] end=107
```

## parses: tree

```
Program[0,107] sourceType="module"
  body: ExpressionStatement[0,107]
    expression: CallExpression[0,107]
      callee: ArrowFunctionExpression[1,104]
        body: BlockStatement[5,104]
          body[0]: ClassDeclaration[6,65]
            id: Identifier[12,13] name="K"
            body: ClassBody[13,65]
              body[0]: MethodDefinition[14,27] kind="method"
                key: Identifier[14,15] name="a"
                value: FunctionExpression[15,27]
                  body: BlockStatement[17,27]
                    body: ReturnStatement[18,26]
                      argument: Literal[25,26] value=1 raw="1"
              body[1]: MethodDefinition[27,44] kind="get"
                key: Identifier[31,32] name="b"
                value: FunctionExpression[32,44]
                  body: BlockStatement[34,44]
                    body: ReturnStatement[35,43]
                      argument: Literal[42,43] value=2 raw="2"
              body[2]: MethodDefinition[44,64] static kind="method"
                key: Identifier[51,52] name="c"
                value: FunctionExpression[52,64]
                  body: BlockStatement[54,64]
                    body: ReturnStatement[55,63]
                      argument: Literal[62,63] value=3 raw="3"
          body[1]: ExpressionStatement[65,103]
            expression: CallExpression[65,103]
              callee: Identifier[65,66] name="g"
              arguments[0]: Identifier[67,68] name="K"
              arguments[1]: ObjectExpression[69,102]
                properties[0]: Property[70,83] method kind="init"
                  key: Identifier[70,71] name="m"
                  value: FunctionExpression[71,83]
                    body: BlockStatement[73,83]
                      body: ReturnStatement[74,82]
                        argument: Literal[81,82] value=4 raw="4"
                properties[1]: Property[84,101] kind="get"
                  key: Identifier[88,89] name="n"
                  value: FunctionExpression[89,101]
                    body: BlockStatement[91,101]
                      body: ReturnStatement[92,100]
                        argument: Literal[99,100] value=5 raw="5"
```

## prints {"mode":"beautify"}: code

```
(
  () => {
    class K {
      a() {
        return 1;
      }
      get b() {
        return 2;
      }
      static c() {
        return 3;
      }
    }
    g(
      K,
      {
        m() {
          return 4;
        },
        get n() {
          return 5;
        }
      }
    );
  }
)();
```

## prints {"mode":"minify"}: code

```
(()=>{class K{a(){return 1}get b(){return 2}static c(){return 3}}g(K,{m(){return 4},get n(){return 5}})})();
```

## prints {"mode":"minify","compress":{},"mangle":{},"module":true}: code

```
g(class{a(){return 1}get b(){return 2}static c(){return 3}},{m(){return 4},get n(){return 5}});
```

## prints {"mode":"copy"}: code

```
(()=>{class K{a(){return 1}get b(){return 2}static c(){return 3}}g(K,{m(){return 4},get n(){return 5}})})()
```
