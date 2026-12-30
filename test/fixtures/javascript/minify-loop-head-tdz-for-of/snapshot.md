## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[13,14] var[15,18] name[19,20] ;[20,21] for[22,25] ([26,27] name[27,30] name[31,32] name[33,35] ([36,37] name[37,38] =[39,40] num[41,42] ,[42,43] [[44,45] ][45,46] )[46,47] )[47,48] name[49,52] ([52,53] )[53,54] }[55,56] end=57
```

## parses: tree

```
Program[0,57] sourceType="module"
  body: FunctionDeclaration[0,56]
    id: Identifier[9,10] name="f"
    body: BlockStatement[13,56]
      body[0]: VariableDeclaration[15,21] kind="var"
        declarations: VariableDeclarator[19,20]
          id: Identifier[19,20] name="a"
      body[1]: ForOfStatement[22,54]
        left: VariableDeclaration[27,32] kind="let"
          declarations: VariableDeclarator[31,32]
            id: Identifier[31,32] name="a"
        right: SequenceExpression[37,46]
          expressions[0]: AssignmentExpression[37,42] operator="="
            left: Identifier[37,38] name="a"
            right: Literal[41,42] value=1 raw="1"
          expressions[1]: ArrayExpression[44,46]
        body: ExpressionStatement[49,54]
          expression: CallExpression[49,54]
            callee: Identifier[49,52] name="foo"
```

## prints {"mode":"beautify"}: code

```
function f() {
  var a;
  for (let a of (a = 1, [])) foo();
}
```

## prints {"mode":"minify"}: code

```
function f(){var a;for(let a of(a=1,[]))foo()}
```

## prints {"mode":"minify","compress":{"passes":2,"ecma":2020},"mangle":true,"module":false,"ecma":2020}: code

```
function f(){for(let f of f=1);}
```

## prints {"mode":"copy"}: code

```
function f() { var a; for (let a of (a = 1, [])) foo() }

```
