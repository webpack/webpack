## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,20] )[20,21] {[21,22] var[22,25] name[26,27] =[27,28] name[28,37] .[37,38] name[38,44] </>/<=/>=[44,45] num[45,46] &&[46,48] name[48,57] [[57,58] num[58,59] ][59,60] ==/!=/===/!==[60,63] void[63,67] num[68,69] ?[69,70] name[70,79] [[79,80] num[80,81] ][81,82] :[82,83] num[83,84] ;[84,85] return[85,91] name[92,93] }[93,94] end=94
```

## parses: tree

```
Program[0,94] sourceType="script"
  body: FunctionDeclaration[0,94]
    id: Identifier[9,10] name="f"
    params: Identifier[11,20] name="arguments"
    body: BlockStatement[21,94]
      body[0]: VariableDeclaration[22,85] kind="var"
        declarations: VariableDeclarator[26,84]
          id: Identifier[26,27] name="b"
          init: ConditionalExpression[28,84]
            test: LogicalExpression[28,69] operator="&&"
              left: BinaryExpression[28,46] operator=">"
                left: MemberExpression[28,44]
                  object: Identifier[28,37] name="arguments"
                  property: Identifier[38,44] name="length"
                right: Literal[45,46] value=1 raw="1"
              right: BinaryExpression[48,69] operator="!=="
                left: MemberExpression[48,60] computed
                  object: Identifier[48,57] name="arguments"
                  property: Literal[58,59] value=1 raw="1"
                right: UnaryExpression[63,69] prefix operator="void"
                  argument: Literal[68,69] value=0 raw="0"
            consequent: MemberExpression[70,82] computed
              object: Identifier[70,79] name="arguments"
              property: Literal[80,81] value=1 raw="1"
            alternate: Literal[83,84] value=9 raw="9"
      body[1]: ReturnStatement[85,93]
        argument: Identifier[92,93] name="b"
```

## prints {"mode":"beautify"}: code

```
throws: Binding arguments in strict mode (1:11)
```

## prints {"mode":"minify","compress":{},"mangle":false,"ecma":2020}: code

```
function f(arguments){return arguments.length>1&&arguments[1]!==void 0?arguments[1]:9}
```
