## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[12,13] ([13,14] function[14,22] ([22,23] name[23,24] )[24,25] {[25,26] return[26,32] function[33,41] ([41,42] )[42,43] {[43,44] return[44,50] name[51,52] }[52,53] }[53,54] )[54,55] ([55,56] [[56,57] num[57,58] ][58,59] )[59,60] }[60,61] end=61
```

## parses: tree

```
Program[0,61] sourceType="module"
  body: FunctionDeclaration[0,61]
    id: Identifier[9,10] name="f"
    body: BlockStatement[12,61]
      body: ExpressionStatement[13,60]
        expression: CallExpression[13,60]
          callee: FunctionExpression[14,54]
            params: Identifier[23,24] name="o"
            body: BlockStatement[25,54]
              body: ReturnStatement[26,53]
                argument: FunctionExpression[33,53]
                  body: BlockStatement[43,53]
                    body: ReturnStatement[44,52]
                      argument: Identifier[51,52] name="o"
          arguments: ArrayExpression[56,59]
            elements: Literal[57,58] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
function f() {
  (
    function (o) {
      return function () {
        return o;
      };
    }
  )([1]);
}
```

## prints {"mode":"minify"}: code

```
function f(){(function(o){return function(){return o}})([1])}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function f(){}
```

## prints {"mode":"copy"}: code

```
function f(){(function(o){return function(){return o}})([1])}
```
