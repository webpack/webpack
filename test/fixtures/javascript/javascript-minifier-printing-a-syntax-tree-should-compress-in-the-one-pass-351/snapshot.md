## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[12,13] ([13,14] function[14,22] ([22,23] name[23,24] )[24,25] {[25,26] class[26,31] name[32,33] {[33,34] name[34,35] =[35,36] name[36,37] }[37,38] name[38,39] ([39,40] new[40,43] name[44,45] ,[45,46] new[46,49] name[50,51] )[51,52] }[52,53] )[53,54] ([54,55] [[55,56] num[56,57] ][57,58] )[58,59] }[59,60] end=60
```

## parses: tree

```
Program[0,60] sourceType="module"
  body: FunctionDeclaration[0,60]
    id: Identifier[9,10] name="f"
    body: BlockStatement[12,60]
      body: ExpressionStatement[13,59]
        expression: CallExpression[13,59]
          callee: FunctionExpression[14,53]
            params: Identifier[23,24] name="o"
            body: BlockStatement[25,53]
              body[0]: ClassDeclaration[26,38]
                id: Identifier[32,33] name="A"
                body: ClassBody[33,38]
                  body: PropertyDefinition[34,37]
                    key: Identifier[34,35] name="x"
                    value: Identifier[36,37] name="o"
              body[1]: ExpressionStatement[38,52]
                expression: CallExpression[38,52]
                  callee: Identifier[38,39] name="g"
                  arguments[0]: NewExpression[40,45]
                    callee: Identifier[44,45] name="A"
                  arguments[1]: NewExpression[46,51]
                    callee: Identifier[50,51] name="A"
          arguments: ArrayExpression[55,58]
            elements: Literal[56,57] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
function f() {
  (
    function (o) {
      class A {
        x=o;
      }
      g(new A(), new A());
    }
  )([1]);
}
```

## prints {"mode":"minify"}: code

```
function f(){(function(o){class A{x=o}g(new A,new A)})([1])}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function f(){!function(n){class o{x=n}g(new o,new o)}([1])}
```

## prints {"mode":"copy"}: code

```
function f(){(function(o){class A{x=o}g(new A,new A)})([1])}
```
