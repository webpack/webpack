## tokenizes: tokens

```
with[0,4] ([4,5] name[5,6] )[6,7] name[7,8] =[8,9] +/-[9,10] string[10,13|11,12]="a" ;[13,14] function[14,22] name[23,24] ([24,25] name[25,28] )[28,29] {[29,30] return[30,36] +/-[36,37] string[37,40|38,39]="a" }[40,41] end=41
```

## parses: tree

```
Program[0,41] sourceType="script"
  body[0]: WithStatement[0,14]
    object: Identifier[5,6] name="o"
    body: ExpressionStatement[7,14]
      expression: AssignmentExpression[7,13] operator="="
        left: Identifier[7,8] name="x"
        right: UnaryExpression[9,13] prefix operator="+"
          argument: Literal[10,13] value="a" raw="\"a\""
  body[1]: FunctionDeclaration[14,41]
    id: Identifier[23,24] name="f"
    params: Identifier[25,28] name="NaN"
    body: BlockStatement[29,41]
      body: ReturnStatement[30,40]
        argument: UnaryExpression[36,40] prefix operator="+"
          argument: Literal[37,40] value="a" raw="\"a\""
```

## prints {"mode":"beautify"}: code

```
throws: 'with' in strict mode (1:0)
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
with(o)x=0/0;function f(a){return 0/0}
```
