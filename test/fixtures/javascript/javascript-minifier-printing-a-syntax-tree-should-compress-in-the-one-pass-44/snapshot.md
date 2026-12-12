## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[12,13] const[14,19] name[20,21] =[22,23] true[24,28] ;[28,29] if[30,32] ([33,34] !/~[34,35] name[35,36] )[36,37] name[38,39] ([39,40] )[40,41] ;[41,42] return[43,49] name[50,51] ?[52,53] num[54,55] :[56,57] num[58,59] }[60,61] end=61
```

## parses: tree

```
Program[0,61] sourceType="module"
  body: FunctionDeclaration[0,61]
    id: Identifier[9,10] name="f"
    body: BlockStatement[12,61]
      body[0]: VariableDeclaration[14,29] kind="const"
        declarations: VariableDeclarator[20,28]
          id: Identifier[20,21] name="t"
          init: Literal[24,28] value=true raw="true"
      body[1]: IfStatement[30,42]
        test: UnaryExpression[34,36] prefix operator="!"
          argument: Identifier[35,36] name="t"
        consequent: ExpressionStatement[38,42]
          expression: CallExpression[38,41]
            callee: Identifier[38,39] name="g"
      body[2]: ReturnStatement[43,59]
        argument: ConditionalExpression[50,59]
          test: Identifier[50,51] name="t"
          consequent: Literal[54,55] value=1 raw="1"
          alternate: Literal[58,59] value=2 raw="2"
```

## prints {"mode":"beautify"}: code

```
function f() {
  const t = true;
  if (!t) g();
  return t ? 1 : 2;
}
```

## prints {"mode":"minify"}: code

```
function f(){const t=true;if(!t)g();return t?1:2}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function f(){return 1}
```

## prints {"mode":"copy"}: code

```
function f(){ const t = true; if (!t) g(); return t ? 1 : 2 }
```
