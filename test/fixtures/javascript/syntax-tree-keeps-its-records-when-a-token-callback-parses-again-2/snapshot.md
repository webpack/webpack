## tokenizes: tokens

```
function[0,8] name[9,14] ([14,15] name[15,16] ,[16,17] name[18,19] )[19,20] {[21,22] ([23,24] {[24,25] name[26,27] :[27,28] num[29,30] ,[30,31] name[32,33] ([33,34] )[34,35] {[36,37] }[37,38] }[39,40] )[40,41] ;[41,42] class[43,48] name[49,50] {[51,52] name[53,54] =[55,56] num[57,58] ;[58,59] name[60,61] ([61,62] )[62,63] {[64,65] }[65,66] }[67,68] }[69,70] end=71
```

## parses: tree

```
Program[0,71] sourceType="module"
  body: FunctionDeclaration[0,70]
    id: Identifier[9,14] name="inner"
    params[0]: Identifier[15,16] name="b"
    params[1]: Identifier[18,19] name="c"
    body: BlockStatement[21,70]
      body[0]: ExpressionStatement[23,42]
        expression: ObjectExpression[24,40]
          properties[0]: Property[26,30] kind="init"
            key: Identifier[26,27] name="r"
            value: Literal[29,30] value=1 raw="1"
          properties[1]: Property[32,38] method kind="init"
            key: Identifier[32,33] name="s"
            value: FunctionExpression[33,38]
              body: BlockStatement[36,38]
      body[1]: ClassDeclaration[43,68]
        id: Identifier[49,50] name="D"
        body: ClassBody[51,68]
          body[0]: PropertyDefinition[53,59]
            key: Identifier[53,54] name="g"
            value: Literal[57,58] value=2 raw="2"
          body[1]: MethodDefinition[60,66] kind="method"
            key: Identifier[60,61] name="h"
            value: FunctionExpression[61,66]
              body: BlockStatement[64,66]
```

## prints {"mode":"beautify"}: code

```
function inner(b, c) {
  ({ r: 1, s() {} });
  class D {
    g=2;
    h() {}
  }
}
```

## prints {"mode":"minify"}: code

```
function inner(b,c){({r:1,s(){}});class D{g=2;h(){}}}
```

## prints {"mode":"copy"}: code

```
function inner(b, c) { ({ r: 1, s() {} }); class D { g = 2; h() {} } }

```
