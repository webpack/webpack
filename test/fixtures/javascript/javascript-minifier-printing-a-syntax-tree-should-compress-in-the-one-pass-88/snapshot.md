## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[12,13] var[14,17] name[18,19] =[20,21] comment[22,35|24,33|22,24]/* name[36,37] ([37,38] )[38,39] ,[39,40] name[41,42] =[43,44] comment[45,58|47,56|45,47]/* new[59,62] name[63,64] ([64,65] num[65,66] )[66,67] ,[67,68] name[69,70] =[71,72] comment[73,86|75,84|73,75]/* name[87,88] ([88,89] name[89,90] ([90,91] )[91,92] )[92,93] ,[93,94] name[95,96] =[97,98] name[99,100] ([100,101] )[101,102] ;[102,103] }[104,105] end=105
```

## parses: tree

```
Program[0,105] sourceType="module"
  body: FunctionDeclaration[0,105]
    id: Identifier[9,10] name="f"
    body: BlockStatement[12,105]
      body: VariableDeclaration[14,103] kind="var"
        declarations[0]: VariableDeclarator[18,39]
          id: Identifier[18,19] name="a"
          init: CallExpression[36,39]
            callee: Identifier[36,37] name="g"
        declarations[1]: VariableDeclarator[41,67]
          id: Identifier[41,42] name="b"
          init: NewExpression[59,67]
            callee: Identifier[63,64] name="C"
            arguments: Literal[65,66] value=1 raw="1"
        declarations[2]: VariableDeclarator[69,93]
          id: Identifier[69,70] name="c"
          init: CallExpression[87,93]
            callee: Identifier[87,88] name="g"
            arguments: CallExpression[89,92]
              callee: Identifier[89,90] name="h"
        declarations[3]: VariableDeclarator[95,102]
          id: Identifier[95,96] name="d"
          init: CallExpression[99,102]
            callee: Identifier[99,100] name="g"
```

## prints {"mode":"beautify"}: code

```
function f() {
  var a = g(), b = new C(1), c = g(h()), d = g();
}
```

## prints {"mode":"minify"}: code

```
function f(){var a=g(),b=new C(1),c=g(h()),d=g()}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function f(){h(),g()}
```

## prints {"mode":"copy"}: code

```
function f(){ var a = /*#__PURE__*/ g(), b = /*@__PURE__*/ new C(1), c = /*#__PURE__*/ g(h()), d = g(); }
```
