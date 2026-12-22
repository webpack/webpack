## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] ,[12,13] name[13,14] )[14,15] {[15,16] var[16,19] name[20,21] =[21,22] name[22,31] .[31,32] name[32,38] </>/<=/>=[38,39] num[39,40] &&[40,42] name[42,51] [[51,52] num[52,53] ][53,54] ==/!=/===/!==[54,57] void[57,61] num[62,63] ?[63,64] name[64,73] [[73,74] num[74,75] ][75,76] :[76,77] num[77,78] ;[78,79] return[79,85] name[86,87] }[87,88] end=88
```

## parses: tree

```
Program[0,88] sourceType="script"
  body: FunctionDeclaration[0,88]
    id: Identifier[9,10] name="f"
    params[0]: Identifier[11,12] name="a"
    params[1]: Identifier[13,14] name="a"
    body: BlockStatement[15,88]
      body[0]: VariableDeclaration[16,79] kind="var"
        declarations: VariableDeclarator[20,78]
          id: Identifier[20,21] name="b"
          init: ConditionalExpression[22,78]
            test: LogicalExpression[22,63] operator="&&"
              left: BinaryExpression[22,40] operator=">"
                left: MemberExpression[22,38]
                  object: Identifier[22,31] name="arguments"
                  property: Identifier[32,38] name="length"
                right: Literal[39,40] value=2 raw="2"
              right: BinaryExpression[42,63] operator="!=="
                left: MemberExpression[42,54] computed
                  object: Identifier[42,51] name="arguments"
                  property: Literal[52,53] value=2 raw="2"
                right: UnaryExpression[57,63] prefix operator="void"
                  argument: Literal[62,63] value=0 raw="0"
            consequent: MemberExpression[64,76] computed
              object: Identifier[64,73] name="arguments"
              property: Literal[74,75] value=2 raw="2"
            alternate: Literal[77,78] value=5 raw="5"
      body[1]: ReturnStatement[79,87]
        argument: Identifier[86,87] name="b"
```

## prints {"mode":"beautify"}: code

```
throws: Argument name clash (1:13)
```

## prints {"mode":"minify","compress":{},"mangle":false,"ecma":2020}: code

```
function f(a,a){return arguments.length>2&&arguments[2]!==void 0?arguments[2]:5}
```
