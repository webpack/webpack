## tokenizes: tokens

```
name[0,1] =[1,2] [[2,3] false[3,8] .[8,9] name[9,17] ([17,18] name[18,19] )[19,20] ,[20,21] new[21,24] true[25,29] ,[29,30] new[30,33] false[34,39] ([39,40] num[40,41] )[41,42] ,[42,43] true[43,47] .[47,48] name[48,49] ,[49,50] name[50,59] .[59,60] name[60,61] ][61,62] ;[62,63] name[63,64] =[64,65] ([65,66] )[66,67] =>[67,69] name[69,78] ;[78,79] class[79,84] name[85,86] {[86,87] name[87,88] =[88,89] name[89,98] ;[98,99] name[99,105] name[106,107] =[107,108] name[108,117] }[117,118] end=118
```

## parses: tree

```
Program[0,118] sourceType="module"
  body[0]: ExpressionStatement[0,63]
    expression: AssignmentExpression[0,62] operator="="
      left: Identifier[0,1] name="x"
      right: ArrayExpression[2,62]
        elements[0]: CallExpression[3,20]
          callee: MemberExpression[3,17]
            object: Literal[3,8] value=false raw="false"
            property: Identifier[9,17] name="toString"
          arguments: Identifier[18,19] name="b"
        elements[1]: NewExpression[21,29]
          callee: Literal[25,29] value=true raw="true"
        elements[2]: NewExpression[30,42]
          callee: Literal[34,39] value=false raw="false"
          arguments: Literal[40,41] value=1 raw="1"
        elements[3]: MemberExpression[43,49]
          object: Literal[43,47] value=true raw="true"
          property: Identifier[48,49] name="x"
        elements[4]: MemberExpression[50,61]
          object: Identifier[50,59] name="undefined"
          property: Identifier[60,61] name="x"
  body[1]: ExpressionStatement[63,79]
    expression: AssignmentExpression[63,78] operator="="
      left: Identifier[63,64] name="y"
      right: ArrowFunctionExpression[65,78] expression
        body: Identifier[69,78] name="undefined"
  body[2]: ClassDeclaration[79,118]
    id: Identifier[85,86] name="A"
    body: ClassBody[86,118]
      body[0]: PropertyDefinition[87,99]
        key: Identifier[87,88] name="u"
        value: Identifier[89,98] name="undefined"
      body[1]: PropertyDefinition[99,117] static
        key: Identifier[106,107] name="v"
        value: Identifier[108,117] name="undefined"
```

## prints {"mode":"beautify"}: code

```
x = [false.toString(b), new true(), new false(1), true.x, undefined.x];
y = () => undefined;
class A {
  u=undefined;
  static v=undefined;
}
```

## prints {"mode":"minify"}: code

```
x=[false.toString(b),new true,new false(1),true.x,undefined.x];y=()=>undefined;class A{u=undefined;static v=undefined}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
x=[(!1).toString(b),new(!0),new(!1)(1),(!0).x,(void 0).x],y=()=>{};class A{u;static v}
```

## prints {"mode":"copy"}: code

```
x=[false.toString(b),new true,new false(1),true.x,undefined.x];y=()=>undefined;class A{u=undefined;static v=undefined}
```
