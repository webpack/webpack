## tokenizes: tokens

```
([0,1] ([1,2] )[2,3] =>[3,5] {[5,6] function[6,14] name[15,16] ([16,17] )[17,18] {[18,19] return[19,25] [[26,27] name[27,28] ([28,29] num[29,30] )[30,31] ,[31,32] name[32,33] ([33,34] num[34,35] )[35,36] ][36,37] }[37,38] class[39,44] name[45,46] {[46,47] }[47,48] name[49,51] ([51,52] ([52,53] )[53,54] =>[54,56] name[56,57] ([57,58] )[58,59] )[59,60] }[60,61] )[61,62] ([62,63] )[63,64] end=64
```

## parses: tree

```
Program[0,64] sourceType="module"
  body: ExpressionStatement[0,64]
    expression: CallExpression[0,64]
      callee: ArrowFunctionExpression[1,61]
        body: BlockStatement[5,61]
          body[0]: FunctionDeclaration[6,38]
            id: Identifier[15,16] name="f"
            body: BlockStatement[18,38]
              body: ReturnStatement[19,37]
                argument: ArrayExpression[26,37]
                  elements[0]: CallExpression[27,31]
                    callee: Identifier[27,28] name="g"
                    arguments: Literal[29,30] value=1 raw="1"
                  elements[1]: CallExpression[32,36]
                    callee: Identifier[32,33] name="g"
                    arguments: Literal[34,35] value=2 raw="2"
          body[1]: ClassDeclaration[39,48]
            id: Identifier[45,46] name="K"
            body: ClassBody[46,48]
          body[2]: ExpressionStatement[49,60]
            expression: CallExpression[49,60]
              callee: Identifier[49,51] name="it"
              arguments: ArrowFunctionExpression[52,59] expression
                body: CallExpression[56,59]
                  callee: Identifier[56,57] name="f"
```

## prints {"mode":"beautify"}: code

```
(
  () => {
    function f() {
      return [g(1), g(2)];
    }
    class K {}
    it(() => f());
  }
)();
```

## prints {"mode":"minify"}: code

```
(()=>{function f(){return[g(1),g(2)]}class K{}it(()=>f())})();
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
it(()=>[g(1),g(2)]);
```

## prints {"mode":"minify","compress":{"side_effects":false},"mangle":{}}: code

```
it(()=>[g(1),g(2)]);
```

## prints {"mode":"copy"}: code

```
(()=>{function f(){return [g(1),g(2)]} class K{} it(()=>f())})()
```
