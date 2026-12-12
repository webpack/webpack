## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[12,13] const[14,19] name[20,21] =[22,23] true[24,28] ,[28,29] name[30,31] =[32,33] false[34,39] ,[39,40] name[41,42] =[43,44] null[45,49] ;[49,50] return[51,57] [[58,59] name[59,60] ,[60,61] name[62,63] ,[63,64] name[65,66] ,[66,67] name[68,69] ,[69,70] name[71,72] ,[72,73] name[74,75] ,[75,76] !/~[77,78] name[78,79] ,[79,80] name[81,82] ,[82,83] name[84,85] ,[85,86] name[87,88] ,[88,89] name[90,91] ][91,92] }[93,94] end=94
```

## parses: tree

```
Program[0,94] sourceType="module"
  body: FunctionDeclaration[0,94]
    id: Identifier[9,10] name="f"
    body: BlockStatement[12,94]
      body[0]: VariableDeclaration[14,50] kind="const"
        declarations[0]: VariableDeclarator[20,28]
          id: Identifier[20,21] name="t"
          init: Literal[24,28] value=true raw="true"
        declarations[1]: VariableDeclarator[30,39]
          id: Identifier[30,31] name="u"
          init: Literal[34,39] value=false raw="false"
        declarations[2]: VariableDeclarator[41,49]
          id: Identifier[41,42] name="n"
          init: Literal[45,49] raw="null"
      body[1]: ReturnStatement[51,92]
        argument: ArrayExpression[58,92]
          elements[0]: Identifier[59,60] name="t"
          elements[1]: Identifier[62,63] name="t"
          elements[2]: Identifier[65,66] name="t"
          elements[3]: Identifier[68,69] name="u"
          elements[4]: Identifier[71,72] name="u"
          elements[5]: Identifier[74,75] name="u"
          elements[6]: UnaryExpression[77,79] prefix operator="!"
            argument: Identifier[78,79] name="t"
          elements[7]: Identifier[81,82] name="n"
          elements[8]: Identifier[84,85] name="n"
          elements[9]: Identifier[87,88] name="n"
          elements[10]: Identifier[90,91] name="n"
```

## prints {"mode":"beautify"}: code

```
function f() {
  const t = true, u = false, n = null;
  return [t, t, t, u, u, u, !t, n, n, n, n];
}
```

## prints {"mode":"minify"}: code

```
function f(){const t=true,u=false,n=null;return[t,t,t,u,u,u,!t,n,n,n,n]}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function f(){let n=null;return[!0,!0,!0,!1,!1,!1,!1,n,n,n,n]}
```

## prints {"mode":"copy"}: code

```
function f(){ const t = true, u = false, n = null; return [t, t, t, u, u, u, !t, n, n, n, n] }
```
