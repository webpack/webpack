## tokenizes: tokens

```
var[0,3] name[4,5] =[6,7] {[8,9] name[10,11] :[11,12] num[13,14] ,[14,15] string[16,19|17,18]="b" :[19,20] [[21,22] num[22,23] ,[23,24] num[25,26] ][26,27] }[28,29] ;[29,30] if[31,33] ([34,35] name[35,36] .[36,37] name[37,38] )[38,39] name[40,47] .[47,48] name[48,51] ([51,52] name[52,53] .[53,54] name[54,55] )[55,56] ;[56,57] end=58
```

## parses: tree

```
Program[0,58] sourceType="module"
  body[0]: VariableDeclaration[0,30] kind="var"
    declarations: VariableDeclarator[4,29]
      id: Identifier[4,5] name="x"
      init: ObjectExpression[8,29]
        properties[0]: Property[10,14] kind="init"
          key: Identifier[10,11] name="a"
          value: Literal[13,14] value=1 raw="1"
        properties[1]: Property[16,27] kind="init"
          key: Literal[16,19] value="b" raw="\"b\""
          value: ArrayExpression[21,27]
            elements[0]: Literal[22,23] value=2 raw="2"
            elements[1]: Literal[25,26] value=3 raw="3"
  body[1]: IfStatement[31,57]
    test: MemberExpression[35,38]
      object: Identifier[35,36] name="x"
      property: Identifier[37,38] name="a"
    consequent: ExpressionStatement[40,57]
      expression: CallExpression[40,56]
        callee: MemberExpression[40,51]
          object: Identifier[40,47] name="console"
          property: Identifier[48,51] name="log"
        arguments: MemberExpression[52,55]
          object: Identifier[52,53] name="x"
          property: Identifier[54,55] name="b"
```

## prints {"mode":"beautify"}: code

```
var x = { a: 1, b: [2, 3] };
if (x.a) console.log(x.b);
```

## prints {"mode":"minify"}: code

```
var x={a:1,b:[2,3]};if(x.a)console.log(x.b);
```

## prints {"mode":"copy"}: code

```
var x = { a: 1, "b": [2, 3] };
if (x.a) console.log(x.b);

```
