## tokenizes: tokens

```
var[0,3] name[4,10] =[11,12] {[13,14] name[16,20] :[20,21] string[22,30|23,29]="target" ,[30,31] name[33,37] :[37,38] function[39,47] ([48,49] )[49,50] {[51,52] return[55,61] this[62,66] ==/!=/===/!==[67,70] name[71,80] ||[81,83] this[84,88] ==/!=/===/!==[89,92] name[93,103] ?[104,105] string[106,115|107,114]="unbound" :[116,117] this[118,122] .[122,123] name[123,127] ;[127,128] }[130,131] }[132,133] ;[133,134] function[135,143] name[144,151] ([151,152] name[152,158] )[158,159] {[160,161] name[163,166] name[167,173] =[174,175] name[176,182] .[182,183] name[183,187] ;[187,188] return[190,196] ([197,198] num[198,199] ,[199,200] name[201,207] )[207,208] ([208,209] )[209,210] ;[210,211] }[212,213] function[214,222] name[223,228] ([228,229] name[229,235] )[235,236] {[237,238] name[240,243] name[244,250] =[251,252] name[253,259] .[259,260] name[260,264] ;[264,265] return[267,273] name[274,280] .[280,281] name[281,285] ([285,286] )[286,287] +/-[288,289] string[290,293|291,292]="," +/-[294,295] ([296,297] num[297,298] ,[298,299] name[300,306] )[306,307] ([307,308] )[308,309] ;[309,310] }[311,312] name[313,320] .[320,321] name[321,324] ([324,325] name[325,332] ([332,333] name[333,339] )[339,340] ,[340,341] name[342,347] ([347,348] name[348,354] )[354,355] )[355,356] ;[356,357] end=358
```

## parses: tree

```
Program[0,358] sourceType="module"
  body[0]: VariableDeclaration[0,134] kind="var"
    declarations: VariableDeclarator[4,133]
      id: Identifier[4,10] name="target"
      init: ObjectExpression[13,133]
        properties[0]: Property[16,30] kind="init"
          key: Identifier[16,20] name="name"
          value: Literal[22,30] value="target" raw="\"target\""
        properties[1]: Property[33,131] kind="init"
          key: Identifier[33,37] name="read"
          value: FunctionExpression[39,131]
            body: BlockStatement[51,131]
              body: ReturnStatement[55,128]
                argument: ConditionalExpression[62,127]
                  test: LogicalExpression[62,103] operator="||"
                    left: BinaryExpression[62,80] operator="==="
                      left: ThisExpression[62,66]
                      right: Identifier[71,80] name="undefined"
                    right: BinaryExpression[84,103] operator="==="
                      left: ThisExpression[84,88]
                      right: Identifier[93,103] name="globalThis"
                  consequent: Literal[106,115] value="unbound" raw="\"unbound\""
                  alternate: MemberExpression[118,127]
                    object: ThisExpression[118,122]
                    property: Identifier[123,127] name="name"
  body[1]: FunctionDeclaration[135,213]
    id: Identifier[144,151] name="unbound"
    params: Identifier[152,158] name="object"
    body: BlockStatement[160,213]
      body[0]: VariableDeclaration[163,188] kind="let"
        declarations: VariableDeclarator[167,187]
          id: Identifier[167,173] name="method"
          init: MemberExpression[176,187]
            object: Identifier[176,182] name="object"
            property: Identifier[183,187] name="read"
      body[1]: ReturnStatement[190,211]
        argument: CallExpression[197,210]
          callee: SequenceExpression[198,207]
            expressions[0]: Literal[198,199] value=0 raw="0"
            expressions[1]: Identifier[201,207] name="method"
  body[2]: FunctionDeclaration[214,312]
    id: Identifier[223,228] name="bound"
    params: Identifier[229,235] name="object"
    body: BlockStatement[237,312]
      body[0]: VariableDeclaration[240,265] kind="let"
        declarations: VariableDeclarator[244,264]
          id: Identifier[244,250] name="method"
          init: MemberExpression[253,264]
            object: Identifier[253,259] name="object"
            property: Identifier[260,264] name="read"
      body[1]: ReturnStatement[267,310]
        argument: BinaryExpression[274,309] operator="+"
          left: BinaryExpression[274,293] operator="+"
            left: CallExpression[274,287]
              callee: MemberExpression[274,285]
                object: Identifier[274,280] name="object"
                property: Identifier[281,285] name="read"
            right: Literal[290,293] value="," raw="\",\""
          right: CallExpression[296,309]
            callee: SequenceExpression[297,306]
              expressions[0]: Literal[297,298] value=0 raw="0"
              expressions[1]: Identifier[300,306] name="method"
  body[3]: ExpressionStatement[313,357]
    expression: CallExpression[313,356]
      callee: MemberExpression[313,324]
        object: Identifier[313,320] name="console"
        property: Identifier[321,324] name="log"
      arguments[0]: CallExpression[325,340]
        callee: Identifier[325,332] name="unbound"
        arguments: Identifier[333,339] name="target"
      arguments[1]: CallExpression[342,355]
        callee: Identifier[342,347] name="bound"
        arguments: Identifier[348,354] name="target"
```

## prints {"mode":"minify"}: code

```
var target={name:"target",read:function(){return this===undefined||this===globalThis?"unbound":this.name}};function unbound(object){let method=object.read;return(0,method)()}function bound(object){let method=object.read;return object.read()+","+(0,method)()}console.log(unbound(target),bound(target));
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var target={name:"target",read:function(){return this===void 0||this===globalThis?"unbound":this.name}};function unbound(object){return(0,object.read)()}function bound(object){let method=object.read;return object.read()+","+method()}console.log(unbound(target),bound(target));
```
