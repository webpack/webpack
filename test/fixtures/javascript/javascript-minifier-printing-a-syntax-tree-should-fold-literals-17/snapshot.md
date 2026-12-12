## tokenizes: tokens

```
var[0,3] {[3,4] [[4,5] name[5,13] ][13,14] :[14,15] name[15,16] }[16,17] =[17,18] {[18,19] }[19,20] ;[20,21] name[21,22] =[22,23] {[23,24] [[24,25] name[25,33] ][33,34] :[34,35] num[35,36] ,[36,37] [[37,38] name[38,41] ][41,42] :[42,43] num[43,44] }[44,45] ;[45,46] class[46,51] name[52,53] {[53,54] [[54,55] name[55,63] ][63,64] ([64,65] )[65,66] {[66,67] }[67,68] }[68,69] end=70
```

## parses: tree

```
Program[0,70] sourceType="module"
  body[0]: VariableDeclaration[0,21] kind="var"
    declarations: VariableDeclarator[3,20]
      id: ObjectPattern[3,17]
        properties: Property[4,16] computed kind="init"
          key: Identifier[5,13] name="Infinity"
          value: Identifier[15,16] name="a"
      init: ObjectExpression[18,20]
  body[1]: ExpressionStatement[21,46]
    expression: AssignmentExpression[21,45] operator="="
      left: Identifier[21,22] name="x"
      right: ObjectExpression[23,45]
        properties[0]: Property[24,36] computed kind="init"
          key: Identifier[25,33] name="Infinity"
          value: Literal[35,36] value=1 raw="1"
        properties[1]: Property[37,44] computed kind="init"
          key: Identifier[38,41] name="NaN"
          value: Literal[43,44] value=2 raw="2"
  body[2]: ClassDeclaration[46,69]
    id: Identifier[52,53] name="A"
    body: ClassBody[53,69]
      body: MethodDefinition[54,68] computed kind="method"
        key: Identifier[55,63] name="Infinity"
        value: FunctionExpression[64,68]
          body: BlockStatement[66,68]
```

## prints {"mode":"beautify"}: code

```
var { [Infinity]: a } = {};
x = { [Infinity]: 1, [NaN]: 2 };
class A {
  [Infinity]() {}
}
```

## prints {"mode":"minify"}: code

```
var{[Infinity]:a}={};x={[Infinity]:1,[NaN]:2};class A{[Infinity](){}}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
var{[1/0]:a}={};x={[1/0]:1,NaN:2};class A{[1/0](){}}
```

## prints {"mode":"copy"}: code

```
var{[Infinity]:a}={};x={[Infinity]:1,[NaN]:2};class A{[Infinity](){}}

```
