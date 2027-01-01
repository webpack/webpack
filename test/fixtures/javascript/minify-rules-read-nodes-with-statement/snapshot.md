## tokenizes: tokens

```
var[0,3] name[4,9] ;[9,10] function[11,19] name[20,28] ([28,29] )[29,30] {[31,32] name[34,39] =[40,41] num[42,43] ;[43,44] }[45,46] name[47,55] ([55,56] )[56,57] ;[57,58] function[59,67] name[68,71] ([71,72] name[72,77] )[77,78] {[79,80] function[82,90] name[91,97] ([97,98] name[98,99] )[99,100] {[101,102] name[105,112] .[112,113] name[113,116] ([116,117] typeof[117,123] this[124,128] ,[128,129] name[130,131] )[131,132] ;[132,133] }[135,136] const[138,143] name[144,150] =[151,152] {[153,154] name[155,161] :[161,162] name[163,169] }[170,171] ;[171,172] name[174,180] .[180,181] name[181,187] ([187,188] name[188,193] )[193,194] ;[194,195] }[196,197] name[198,201] ([201,202] num[202,203] )[203,204] ;[204,205] with[206,210] ([211,212] {[212,213] name[214,219] :[219,220] num[221,222] }[223,224] )[224,225] {[226,227] name[229,236] .[236,237] name[237,240] ([240,241] name[241,246] )[246,247] ;[247,248] }[249,250] name[251,258] .[258,259] name[259,262] ([262,263] name[263,268] )[268,269] ;[269,270] end=271
```

## parses: tree

```
Program[0,271] sourceType="script"
  body[0]: VariableDeclaration[0,10] kind="var"
    declarations: VariableDeclarator[4,9]
      id: Identifier[4,9] name="level"
  body[1]: FunctionDeclaration[11,46]
    id: Identifier[20,28] name="setLevel"
    body: BlockStatement[31,46]
      body: ExpressionStatement[34,44]
        expression: AssignmentExpression[34,43] operator="="
          left: Identifier[34,39] name="level"
          right: Literal[42,43] value=5 raw="5"
  body[2]: ExpressionStatement[47,58]
    expression: CallExpression[47,57]
      callee: Identifier[47,55] name="setLevel"
  body[3]: FunctionDeclaration[59,197]
    id: Identifier[68,71] name="run"
    params: Identifier[72,77] name="value"
    body: BlockStatement[79,197]
      body[0]: FunctionDeclaration[82,136]
        id: Identifier[91,97] name="method"
        params: Identifier[98,99] name="a"
        body: BlockStatement[101,136]
          body: ExpressionStatement[105,133]
            expression: CallExpression[105,132]
              callee: MemberExpression[105,116]
                object: Identifier[105,112] name="console"
                property: Identifier[113,116] name="log"
              arguments[0]: UnaryExpression[117,128] prefix operator="typeof"
                argument: ThisExpression[124,128]
              arguments[1]: Identifier[130,131] name="a"
      body[1]: VariableDeclaration[138,172] kind="const"
        declarations: VariableDeclarator[144,171]
          id: Identifier[144,150] name="holder"
          init: ObjectExpression[153,171]
            properties: Property[155,169] kind="init"
              key: Identifier[155,161] name="method"
              value: Identifier[163,169] name="method"
      body[2]: ExpressionStatement[174,195]
        expression: CallExpression[174,194]
          callee: MemberExpression[174,187]
            object: Identifier[174,180] name="holder"
            property: Identifier[181,187] name="method"
          arguments: Identifier[188,193] name="value"
  body[4]: ExpressionStatement[198,205]
    expression: CallExpression[198,204]
      callee: Identifier[198,201] name="run"
      arguments: Literal[202,203] value=3 raw="3"
  body[5]: WithStatement[206,250]
    object: ObjectExpression[212,224]
      properties: Property[214,222] kind="init"
        key: Identifier[214,219] name="level"
        value: Literal[221,222] value=6 raw="6"
    body: BlockStatement[226,250]
      body: ExpressionStatement[229,248]
        expression: CallExpression[229,247]
          callee: MemberExpression[229,240]
            object: Identifier[229,236] name="console"
            property: Identifier[237,240] name="log"
          arguments: Identifier[241,246] name="level"
  body[6]: ExpressionStatement[251,270]
    expression: CallExpression[251,269]
      callee: MemberExpression[251,262]
        object: Identifier[251,258] name="console"
        property: Identifier[259,262] name="log"
      arguments: Identifier[263,268] name="level"
```

## prints {"mode":"beautify"}: code

```
throws: 'with' in strict mode (14:0)
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
var level;function setLevel(){level=5}setLevel();function run(value){({method:function(a){console.log(typeof this,a)}}).method(value)}run(3);with({level:6})console.log(level);console.log(level);
```
