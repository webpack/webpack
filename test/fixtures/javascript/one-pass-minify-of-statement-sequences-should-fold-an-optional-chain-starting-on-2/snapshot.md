## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,20] )[20,21] {[21,22] return[22,28] name[29,38] ?.[38,40] name[40,41] }[41,42] var[42,45] name[46,47] =[47,48] {[48,49] name[49,50] :[50,51] {[51,52] name[52,53] :[53,54] num[54,55] }[55,56] }[56,57] ;[57,58] name[58,65] .[65,66] name[66,69] ([69,70] name[70,71] ([71,72] {[72,73] name[73,74] :[74,75] num[75,76] }[76,77] )[77,78] ,[78,79] ([79,80] void[80,84] name[85,92] .[92,93] name[93,96] ([96,97] num[97,98] )[98,99] )[99,100] ?.[100,102] name[102,103] ,[103,104] ([104,105] null[105,109] ?.[109,111] name[111,112] )[112,113] **[113,115] num[115,116] ,[116,117] name[117,118] ?.[118,120] name[120,121] .[121,122] name[122,123] )[123,124] end=124
```

## parses: tree

```
Program[0,124] sourceType="module"
  body[0]: FunctionDeclaration[0,42]
    id: Identifier[9,10] name="f"
    params: Identifier[11,20] name="undefined"
    body: BlockStatement[21,42]
      body: ReturnStatement[22,41]
        argument: ChainExpression[29,41]
          expression: MemberExpression[29,41] optional
            object: Identifier[29,38] name="undefined"
            property: Identifier[40,41] name="a"
  body[1]: VariableDeclaration[42,58] kind="var"
    declarations: VariableDeclarator[46,57]
      id: Identifier[46,47] name="o"
      init: ObjectExpression[48,57]
        properties: Property[49,56] kind="init"
          key: Identifier[49,50] name="a"
          value: ObjectExpression[51,56]
            properties: Property[52,55] kind="init"
              key: Identifier[52,53] name="b"
              value: Literal[54,55] value=1 raw="1"
  body[2]: ExpressionStatement[58,124]
    expression: CallExpression[58,124]
      callee: MemberExpression[58,69]
        object: Identifier[58,65] name="console"
        property: Identifier[66,69] name="log"
      arguments[0]: CallExpression[70,78]
        callee: Identifier[70,71] name="f"
        arguments: ObjectExpression[72,77]
          properties: Property[73,76] kind="init"
            key: Identifier[73,74] name="a"
            value: Literal[75,76] value=2 raw="2"
      arguments[1]: ChainExpression[79,103]
        expression: MemberExpression[79,103] optional
          object: UnaryExpression[80,99] prefix operator="void"
            argument: CallExpression[85,99]
              callee: MemberExpression[85,96]
                object: Identifier[85,92] name="console"
                property: Identifier[93,96] name="log"
              arguments: Literal[97,98] value=3 raw="3"
          property: Identifier[102,103] name="a"
      arguments[2]: BinaryExpression[104,116] operator="**"
        left: ChainExpression[105,112]
          expression: MemberExpression[105,112] optional
            object: Literal[105,109] raw="null"
            property: Identifier[111,112] name="a"
        right: Literal[115,116] value=2 raw="2"
      arguments[3]: ChainExpression[117,123]
        expression: MemberExpression[117,123]
          object: MemberExpression[117,121] optional
            object: Identifier[117,118] name="o"
            property: Identifier[120,121] name="a"
          property: Identifier[122,123] name="b"
```

## prints {"mode":"beautify"}: code

```
function f(undefined) {
  return undefined?.a;
}
var o = { a: { b: 1 } };
console.log(f({ a: 2 }), (void console.log(3))?.a, null?.a ** 2, o?.a.b);
```

## prints {"mode":"minify"}: code

```
function f(undefined){return undefined?.a}var o={a:{b:1}};console.log(f({a:2}),(void console.log(3))?.a,null?.a**2,o?.a.b);
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function f(n){return n?.a}var o={a:{b:1}};console.log(f({a:2}),(void console.log(3))?.a,null?.a**2,o?.a.b);
```

## prints {"mode":"copy"}: code

```
function f(undefined){return undefined?.a}var o={a:{b:1}};console.log(f({a:2}),(void console.log(3))?.a,(null?.a)**2,o?.a.b)
```
