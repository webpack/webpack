## tokenizes: tokens

```
function[0,8] name[9,17] ([17,18] )[18,19] {[20,21] var[23,26] name[27,33] ;[33,34] try[36,39] {[40,41] throw[42,47] num[48,49] ;[49,50] }[51,52] catch[53,58] ([59,60] name[60,65] )[65,66] {[67,68] name[71,76] =[77,78] function[79,87] ([87,88] )[88,89] {[90,91] return[92,98] this[99,103] ;[103,104] }[105,106] ;[106,107] name[110,116] =[117,118] name[119,124] ([124,125] )[125,126] ==/!=/===/!==[127,130] name[131,141] ;[141,142] }[144,145] return[147,153] name[154,160] ;[160,161] }[162,163] function[164,172] name[173,180] ([180,181] )[181,182] {[183,184] var[186,189] name[190,196] ;[196,197] try[199,202] {[203,204] throw[205,210] num[211,212] ;[212,213] }[214,215] catch[216,221] ([222,223] name[223,228] )[228,229] {[230,231] name[234,240] =[241,242] delete[243,249] name[250,255] ;[255,256] }[258,259] return[261,267] name[268,274] ;[274,275] }[276,277] name[278,285] .[285,286] name[286,289] ([289,290] name[290,298] ([298,299] )[299,300] ,[300,301] name[302,309] ([309,310] )[310,311] )[311,312] ;[312,313] end=314
```

## parses: tree

```
Program[0,314] sourceType="script"
  body[0]: FunctionDeclaration[0,163]
    id: Identifier[9,17] name="receiver"
    body: BlockStatement[20,163]
      body[0]: VariableDeclaration[23,34] kind="var"
        declarations: VariableDeclarator[27,33]
          id: Identifier[27,33] name="result"
      body[1]: TryStatement[36,145]
        block: BlockStatement[40,52]
          body: ThrowStatement[42,50]
            argument: Literal[48,49] value=0 raw="0"
        handler: CatchClause[53,145]
          param: Identifier[60,65] name="value"
          body: BlockStatement[67,145]
            body[0]: ExpressionStatement[71,107]
              expression: AssignmentExpression[71,106] operator="="
                left: Identifier[71,76] name="value"
                right: FunctionExpression[79,106]
                  body: BlockStatement[90,106]
                    body: ReturnStatement[92,104]
                      argument: ThisExpression[99,103]
            body[1]: ExpressionStatement[110,142]
              expression: AssignmentExpression[110,141] operator="="
                left: Identifier[110,116] name="result"
                right: BinaryExpression[119,141] operator="==="
                  left: CallExpression[119,126]
                    callee: Identifier[119,124] name="value"
                  right: Identifier[131,141] name="globalThis"
      body[2]: ReturnStatement[147,161]
        argument: Identifier[154,160] name="result"
  body[1]: FunctionDeclaration[164,277]
    id: Identifier[173,180] name="deleted"
    body: BlockStatement[183,277]
      body[0]: VariableDeclaration[186,197] kind="var"
        declarations: VariableDeclarator[190,196]
          id: Identifier[190,196] name="result"
      body[1]: TryStatement[199,259]
        block: BlockStatement[203,215]
          body: ThrowStatement[205,213]
            argument: Literal[211,212] value=0 raw="0"
        handler: CatchClause[216,259]
          param: Identifier[223,228] name="value"
          body: BlockStatement[230,259]
            body: ExpressionStatement[234,256]
              expression: AssignmentExpression[234,255] operator="="
                left: Identifier[234,240] name="result"
                right: UnaryExpression[243,255] prefix operator="delete"
                  argument: Identifier[250,255] name="value"
      body[2]: ReturnStatement[261,275]
        argument: Identifier[268,274] name="result"
  body[2]: ExpressionStatement[278,313]
    expression: CallExpression[278,312]
      callee: MemberExpression[278,289]
        object: Identifier[278,285] name="console"
        property: Identifier[286,289] name="log"
      arguments[0]: CallExpression[290,300]
        callee: Identifier[290,298] name="receiver"
      arguments[1]: CallExpression[302,311]
        callee: Identifier[302,309] name="deleted"
```

## prints {"mode":"beautify"}: code

```
throws: Deleting local variable in strict mode (12:11)
```

## prints {"mode":"minify","module":false,"ecma":2020,"compress":{"ecma":2020},"mangle":true}: code

```
function receiver(){var e;return e=function(){return this}()===globalThis}function deleted(){return!1}console.log(receiver(),deleted());
```

## prints {"mode":"minify","module":false,"ecma":2020,"compress":{"ecma":2020},"mangle":false}: code

```
function receiver(){var result;return result=function(){return this}()===globalThis}function deleted(){return!1}console.log(receiver(),deleted());
```

## prints {"mode":"minify","module":false,"ecma":5,"compress":{"ecma":2020},"mangle":false}: code

```
function receiver(){var result;try{throw 0}catch(value){result=(value=function(){return this})()===globalThis}return result}function deleted(){var result;try{throw 0}catch(value){result=!1}return result}console.log(receiver(),deleted());
```
