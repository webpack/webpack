## tokenizes: tokens

```
const[0,5] {[6,7] name[8,9] =[10,11] num[12,13] ,[13,14] name[15,16] =[17,18] num[19,20] }[21,22] =[23,24] {[25,26] name[27,28] :[28,29] num[30,31] }[32,33] ;[33,34] export[36,42] default[43,50] [[51,52] name[52,53] ,[53,54] name[55,56] ,[56,57] ([58,59] ([59,60] ...[60,63] name[63,67] )[67,68] =>[69,71] name[72,76] .[76,77] name[77,83] )[83,84] ([84,85] string[85,88|86,87]="x" ,[88,89] string[90,93|91,92]="y" )[93,94] ][94,95] ;[95,96] end=97
```

## parses: tree

```
Program[0,97] sourceType="module"
  body[0]: VariableDeclaration[0,34] kind="const"
    declarations: VariableDeclarator[6,33]
      id: ObjectPattern[6,22]
        properties[0]: Property[8,13] shorthand kind="init"
          key: Identifier[8,9] name="a"
          value: AssignmentPattern[8,13]
            left: Identifier[8,9] name="a"
            right: Literal[12,13] value=1 raw="1"
        properties[1]: Property[15,20] shorthand kind="init"
          key: Identifier[15,16] name="b"
          value: AssignmentPattern[15,20]
            left: Identifier[15,16] name="b"
            right: Literal[19,20] value=2 raw="2"
      init: ObjectExpression[25,33]
        properties: Property[27,31] kind="init"
          key: Identifier[27,28] name="b"
          value: Literal[30,31] value=7 raw="7"
  body[1]: ExportDefaultDeclaration[36,96]
    declaration: ArrayExpression[51,95]
      elements[0]: Identifier[52,53] name="a"
      elements[1]: Identifier[55,56] name="b"
      elements[2]: CallExpression[58,94]
        callee: ArrowFunctionExpression[59,83] expression
          params: RestElement[60,67]
            argument: Identifier[63,67] name="tail"
          body: MemberExpression[72,83]
            object: Identifier[72,76] name="tail"
            property: Identifier[77,83] name="length"
        arguments[0]: Literal[85,88] value="x" raw="\"x\""
        arguments[1]: Literal[90,93] value="y" raw="\"y\""
```

## prints {"mode":"beautify"}: code

```
const { a = 1, b = 2 } = { b: 7 };

export default [a, b, ((...tail) => tail.length)("x", "y")];
```

## prints {"mode":"minify"}: code

```
const{a=1,b=2}={b:7};export default[a,b,((...tail)=>tail.length)("x","y")];
```

## prints {"mode":"copy"}: code

```
const { a = 1, b = 2 } = { b: 7 };

export default [a, b, ((...tail) => tail.length)("x", "y")];

```
