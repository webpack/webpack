## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[13,14] if[15,17] ([18,19] name[19,20] )[20,21] return[22,28] num[29,30] ;[30,31] return[32,38] num[39,40] ;[40,41] }[42,43] if[44,46] ([47,48] name[48,49] )[49,50] name[51,52] ([52,53] )[53,54] ;[54,55] end=55
```

## parses: tree

```
Program[0,55] sourceType="module"
  body[0]: FunctionDeclaration[0,43]
    id: Identifier[9,10] name="f"
    body: BlockStatement[13,43]
      body[0]: IfStatement[15,31]
        test: Identifier[19,20] name="a"
        consequent: ReturnStatement[22,31]
          argument: Literal[29,30] value=1 raw="1"
      body[1]: ReturnStatement[32,41]
        argument: Literal[39,40] value=2 raw="2"
  body[1]: IfStatement[44,55]
    test: Identifier[48,49] name="b"
    consequent: ExpressionStatement[51,55]
      expression: CallExpression[51,54]
        callee: Identifier[51,52] name="c"
```

## prints {"mode":"beautify"}: code

```
function f() {
  if (a) return 1;
  return 2;
}
if (b) c();
```

## prints {"mode":"minify"}: code

```
function f(){if(a)return 1;return 2}if(b)c();
```

## parses {"entry":"parse","options":{"ranges":false}}: estree

```
Program[0,55](body=[FunctionDeclaration[0,43](id=Identifier[9,10](name="f") expression=false generator=false async=false params=[] body=BlockStatement[13,43](body=[IfStatement[15,31](test=Identifier[19,20](name="a") consequent=ReturnStatement[22,31](argument=Literal[29,30](value=1 raw="1")) alternate=null),ReturnStatement[32,41](argument=Literal[39,40](value=2 raw="2"))])),IfStatement[44,55](test=Identifier[48,49](name="b") consequent=ExpressionStatement[51,55](expression=CallExpression[51,54](callee=Identifier[51,52](name="c") arguments=[] optional=false)) alternate=null)] sourceType="script")
```

## prints {"mode":"copy"}: code

```
function f() { if (a) return 1; return 2; } if (b) c();
```
