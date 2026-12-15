## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[12,13] ([13,14] function[14,22] ([22,23] name[23,24] )[24,25] {[25,26] for[26,29] ([29,30] ;[30,31] ;[31,32] )[32,33] name[33,34] ([34,35] name[35,36] )[36,37] }[37,38] )[38,39] ([39,40] [[40,41] num[41,42] ][42,43] )[43,44] }[44,45] end=45
```

## parses: tree

```
Program[0,45] sourceType="module"
  body: FunctionDeclaration[0,45]
    id: Identifier[9,10] name="f"
    body: BlockStatement[12,45]
      body: ExpressionStatement[13,44]
        expression: CallExpression[13,44]
          callee: FunctionExpression[14,38]
            params: Identifier[23,24] name="o"
            body: BlockStatement[25,38]
              body: ForStatement[26,37]
                body: ExpressionStatement[33,37]
                  expression: CallExpression[33,37]
                    callee: Identifier[33,34] name="g"
                    arguments: Identifier[35,36] name="o"
          arguments: ArrayExpression[40,43]
            elements: Literal[41,42] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
function f() {
  (
    function(o) {
      for (;;) g(o);
    }
  )([1]);
}
```

## prints {"mode":"minify"}: code

```
function f(){(function(o){for(;;)g(o)})([1])}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function f(){(function(o){for(;;)g(o)})([1])}
```

## prints {"mode":"copy"}: code

```
function f(){(function(o){for(;;)g(o)})([1])}
```
