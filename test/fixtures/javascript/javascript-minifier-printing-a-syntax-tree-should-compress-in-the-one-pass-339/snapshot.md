## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[12,13] ([13,14] function[14,22] ([22,23] name[23,24] )[24,25] {[25,26] name[26,27] ([27,28] name[28,29] )[29,30] }[30,31] )[31,32] ([32,33] {[33,34] name[34,37] name[38,39] ([39,40] )[40,41] {[41,42] return[42,48] num[49,50] }[50,51] }[51,52] )[52,53] }[53,54] end=54
```

## parses: tree

```
Program[0,54] sourceType="module"
  body: FunctionDeclaration[0,54]
    id: Identifier[9,10] name="f"
    body: BlockStatement[12,54]
      body: ExpressionStatement[13,53]
        expression: CallExpression[13,53]
          callee: FunctionExpression[14,31]
            params: Identifier[23,24] name="o"
            body: BlockStatement[25,31]
              body: ExpressionStatement[26,30]
                expression: CallExpression[26,30]
                  callee: Identifier[26,27] name="g"
                  arguments: Identifier[28,29] name="o"
          arguments: ObjectExpression[33,52]
            properties: Property[34,51] kind="get"
              key: Identifier[38,39] name="h"
              value: FunctionExpression[39,51]
                body: BlockStatement[41,51]
                  body: ReturnStatement[42,50]
                    argument: Literal[49,50] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
function f() {
  (
    function(o) {
      g(o);
    }
  )(
    {
      get h() {
        return 1;
      }
    }
  );
}
```

## prints {"mode":"minify"}: code

```
function f(){(function(o){g(o)})({get h(){return 1}})}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function f(){g({get h(){return 1}})}
```

## prints {"mode":"copy"}: code

```
function f(){(function(o){g(o)})({get h(){return 1}})}
```
