## tokenizes: tokens

```
name[0,1] =[1,2] [[2,3] string[3,7|4,6]="ab" .[7,8] name[8,16] ([16,17] num[17,18] )[18,19] ,[19,20] name[20,24] .[24,25] name[25,29] ([29,30] +/-[30,31] num[31,32] )[32,33] ,[33,34] string[34,37|35,36]="x" .[37,38] name[38,44] ([44,45] num[45,46] )[46,47] ][47,48] end=48
```

## parses: tree

```
Program[0,48] sourceType="module"
  body: ExpressionStatement[0,48]
    expression: AssignmentExpression[0,48] operator="="
      left: Identifier[0,1] name="x"
      right: ArrayExpression[2,48]
        elements[0]: CallExpression[3,19]
          callee: MemberExpression[3,16]
            object: Literal[3,7] value="ab" raw="\"ab\""
            property: Identifier[8,16] name="padStart"
          arguments: Literal[17,18] value=3 raw="3"
        elements[1]: CallExpression[20,33]
          callee: MemberExpression[20,29]
            object: Identifier[20,24] name="Math"
            property: Identifier[25,29] name="sign"
          arguments: UnaryExpression[30,32] prefix operator="-"
            argument: Literal[31,32] value=2 raw="2"
        elements[2]: CallExpression[34,47]
          callee: MemberExpression[34,44]
            object: Literal[34,37] value="x" raw="\"x\""
            property: Identifier[38,44] name="repeat"
          arguments: Literal[45,46] value=2 raw="2"
```

## prints {"mode":"beautify"}: code

```
x = ["ab".padStart(3), Math.sign(-2), "x".repeat(2)];
```

## prints {"mode":"minify"}: code

```
x=["ab".padStart(3),Math.sign(-2),"x".repeat(2)];
```

## prints {"mode":"minify","compress":{"toplevel":false,"builtinsEcma":2020},"mangle":{"toplevel":false}}: code

```
x=[" ab",-1,"xx"];
```

## prints {"mode":"minify","compress":{"toplevel":false,"ecma":2015},"mangle":{"toplevel":false}}: code

```
x=["ab".padStart(3),-1,"xx"];
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
x=["ab".padStart(3),Math.sign(-2),"x".repeat(2)];
```

## prints {"mode":"minify","compress":{"toplevel":false,"ecma":2020,"builtinsEcma":5},"mangle":{"toplevel":false}}: code

```
x=["ab".padStart(3),Math.sign(-2),"x".repeat(2)];
```

## prints {"mode":"copy"}: code

```
x=["ab".padStart(3),Math.sign(-2),"x".repeat(2)]
```
