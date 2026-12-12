## tokenizes: tokens

```
name[0,5] name[6,9] =[10,11] name[12,14] ([14,15] )[15,16] ;[16,17] name[18,20] ([20,21] name[21,22] =[23,24] num[25,26] ,[26,27] name[28,29] _=[30,32] num[33,34] ,[34,35] name[36,37] .[37,38] name[38,39] =[40,41] num[42,43] ,[43,44] [[45,46] name[46,47] ,[47,48] name[49,50] ][50,51] =[52,53] [[54,55] name[55,56] ,[56,57] name[58,59] ][59,60] ,[60,61] ([62,63] {[63,64] name[65,66] }[67,68] =[69,70] name[71,72] )[72,73] )[73,74] ;[74,75] end=75
```

## parses: tree

```
Program[0,75] sourceType="module"
  body[0]: VariableDeclaration[0,17] kind="using"
    declarations: VariableDeclarator[6,16]
      id: Identifier[6,9] name="res"
      init: CallExpression[12,16]
        callee: Identifier[12,14] name="fn"
  body[1]: ExpressionStatement[18,75]
    expression: CallExpression[18,74]
      callee: Identifier[18,20] name="fn"
      arguments[0]: AssignmentExpression[21,26] operator="="
        left: Identifier[21,22] name="a"
        right: Literal[25,26] value=1 raw="1"
      arguments[1]: AssignmentExpression[28,34] operator="+="
        left: Identifier[28,29] name="a"
        right: Literal[33,34] value=2 raw="2"
      arguments[2]: AssignmentExpression[36,43] operator="="
        left: MemberExpression[36,39]
          object: Identifier[36,37] name="a"
          property: Identifier[38,39] name="b"
        right: Literal[42,43] value=3 raw="3"
      arguments[3]: AssignmentExpression[45,60] operator="="
        left: ArrayPattern[45,51]
          elements[0]: Identifier[46,47] name="a"
          elements[1]: Identifier[49,50] name="b"
        right: ArrayExpression[54,60]
          elements[0]: Identifier[55,56] name="b"
          elements[1]: Identifier[58,59] name="a"
      arguments[4]: AssignmentExpression[63,72] operator="="
        left: ObjectPattern[63,68]
          properties: Property[65,66] shorthand kind="init"
            key: Identifier[65,66] name="a"
            value: Identifier[65,66] name="a"
        right: Identifier[71,72] name="x"
```

## prints {"mode":"beautify"}: code

```
using res = fn();
fn(a = 1, a += 2, a.b = 3, ([a, b] = [b, a]), ({ a } = x));
```

## prints {"mode":"minify"}: code

```
using res=fn();fn(a=1,a+=2,a.b=3,([a,b]=[b,a]),({a}=x));
```

## prints {"mode":"copy"}: code

```
using res = fn(); fn(a = 1, a += 2, a.b = 3, [a, b] = [b, a], ({ a } = x));
```
