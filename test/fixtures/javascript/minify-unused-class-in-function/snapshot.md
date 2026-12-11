## tokenizes: tokens

```
name[0,12] ([12,13] function[13,21] name[22,23] ([23,24] )[24,25] {[25,26] ([27,28] class[28,33] name[34,38] extends[39,46] name[47,54] {[55,56] name[57,58] ([58,59] )[59,60] {[60,61] name[62,66] .[66,67] name[67,68] }[69,70] }[71,72] )[72,73] ;[73,74] return[75,81] num[82,83] }[84,85] )[85,86] end=87
```

## parses: tree

```
Program[0,87] sourceType="module"
  body: ExpressionStatement[0,86]
    expression: CallExpression[0,86]
      callee: Identifier[0,12] name="someFunction"
      arguments: FunctionExpression[13,85]
        id: Identifier[22,23] name="f"
        body: BlockStatement[25,85]
          body[0]: ExpressionStatement[27,74]
            expression: ClassExpression[28,72]
              id: Identifier[34,38] name="Dead"
              superClass: Identifier[47,54] name="Unknown"
              body: ClassBody[55,72]
                body: MethodDefinition[57,70] kind="method"
                  key: Identifier[57,58] name="m"
                  value: FunctionExpression[58,70]
                    body: BlockStatement[60,70]
                      body: ExpressionStatement[62,68]
                        expression: MemberExpression[62,68]
                          object: Identifier[62,66] name="Dead"
                          property: Identifier[67,68] name="x"
          body[1]: ReturnStatement[75,83]
            argument: Literal[82,83] value=0 raw="0"
```

## prints {"mode":"beautify"}: code

```
someFunction(
  function f() {
    (
      class Dead extends Unknown {
        m() {
          Dead.x;
        }
      }
    );
    return 0;
  }
);
```

## prints {"mode":"minify"}: code

```
someFunction(function f(){(class Dead extends Unknown{m(){Dead.x}});return 0});
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
someFunction(function(){return class Dead extends Unknown{m(){Dead.x}},0});
```

## prints {"mode":"copy"}: code

```
someFunction(function f(){ (class Dead extends Unknown { m(){ Dead.x } }); return 0 })

```
