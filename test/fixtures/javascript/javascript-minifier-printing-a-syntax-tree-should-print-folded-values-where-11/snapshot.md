## tokenizes: tokens

```
export[0,6] function[7,15] name[16,17] ([17,18] )[18,19] {[19,20] ([21,22] function[22,30] ([30,31] )[31,32] {[32,33] return[34,40] name[41,42] ?[43,44] num[45,46] :[47,48] num[49,50] }[51,52] )[52,53] ([53,54] )[54,55] }[56,57] end=57
```

## parses: tree

```
Program[0,57] sourceType="module"
  body: ExportNamedDeclaration[0,57]
    declaration: FunctionDeclaration[7,57]
      id: Identifier[16,17] name="g"
      body: BlockStatement[19,57]
        body: ExpressionStatement[21,55]
          expression: CallExpression[21,55]
            callee: FunctionExpression[22,52]
              body: BlockStatement[32,52]
                body: ReturnStatement[34,50]
                  argument: ConditionalExpression[41,50]
                    test: Identifier[41,42] name="c"
                    consequent: Literal[45,46] value=1 raw="1"
                    alternate: Literal[49,50] value=2 raw="2"
```

## prints {"mode":"beautify"}: code

```
export function g() {
  (
    function () {
      return c ? 1 : 2;
    }
  )();
}
```

## prints {"mode":"minify"}: code

```
export function g(){(function(){return c?1:2})()}
```

## prints {"mode":"minify","compress":{},"mangle":true,"module":true}: code

```
export function g(){c?1:2}
```

## prints {"mode":"copy"}: code

```
export function g(){ (function(){ return c ? 1 : 2 })() }
```
