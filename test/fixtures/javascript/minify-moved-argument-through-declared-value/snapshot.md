## tokenizes: tokens

```
([0,1] function[1,9] ([10,11] )[11,12] {[13,14] function[16,24] name[25,32] ([32,33] name[33,38] )[38,39] {[40,41] var[44,47] name[48,54] =[55,56] name[57,67] ([67,68] name[68,73] )[73,74] ;[74,75] return[78,84] name[85,91] ;[91,92] }[94,95] function[97,105] name[106,118] ([118,119] name[119,123] )[123,124] {[125,126] var[129,132] name[133,141] =[142,143] name[144,151] ([151,152] name[152,156] .[156,157] name[157,163] *[164,165] num[166,167] +/-[168,169] string[170,172|171,171]="" )[172,173] ;[173,174] return[177,183] [[184,185] name[185,193] ,[193,194] name[195,203] /[204,205] num[206,207] ][207,208] ;[208,209] }[211,212] function[214,222] name[223,233] ([233,234] name[234,239] )[239,240] {[241,242] var[245,248] name[249,255] =[256,257] name[258,268] ([268,269] name[269,274] )[274,275] ;[275,276] return[279,285] name[286,292] +/-[293,294] name[295,301] ;[301,302] }[304,305] name[307,313] .[313,314] name[314,321] =[322,323] {[324,325] name[326,338] ,[338,339] name[340,350] }[351,352] ;[352,353] }[354,355] )[355,356] ([356,357] )[357,358] ;[358,359] name[360,367] .[367,368] name[368,371] ([371,372] name[372,378] .[378,379] name[379,386] .[386,387] name[387,399] ([399,400] {[400,401] name[402,408] :[408,409] num[410,411] }[412,413] )[413,414] ,[414,415] name[416,422] .[422,423] name[423,430] .[430,431] name[431,441] ([441,442] string[442,445|443,444]="4" )[445,446] )[446,447] ;[447,448] end=449
```

## parses: tree

```
Program[0,449] sourceType="module"
  body[0]: ExpressionStatement[0,359]
    expression: CallExpression[0,358]
      callee: FunctionExpression[1,355]
        body: BlockStatement[13,355]
          body[0]: FunctionDeclaration[16,95]
            id: Identifier[25,32] name="getSize"
            params: Identifier[33,38] name="value"
            body: BlockStatement[40,95]
              body[0]: VariableDeclaration[44,75] kind="var"
                declarations: VariableDeclarator[48,74]
                  id: Identifier[48,54] name="parsed"
                  init: CallExpression[57,74]
                    callee: Identifier[57,67] name="parseFloat"
                    arguments: Identifier[68,73] name="value"
              body[1]: ReturnStatement[78,92]
                argument: Identifier[85,91] name="parsed"
          body[1]: FunctionDeclaration[97,212]
            id: Identifier[106,118] name="createCircle"
            params: Identifier[119,123] name="info"
            body: BlockStatement[125,212]
              body[0]: VariableDeclaration[129,174] kind="var"
                declarations: VariableDeclarator[133,173]
                  id: Identifier[133,141] name="diameter"
                  init: CallExpression[144,173]
                    callee: Identifier[144,151] name="getSize"
                    arguments: BinaryExpression[152,172] operator="+"
                      left: BinaryExpression[152,167] operator="*"
                        left: MemberExpression[152,163]
                          object: Identifier[152,156] name="info"
                          property: Identifier[157,163] name="radius"
                        right: Literal[166,167] value=2 raw="2"
                      right: Literal[170,172] raw="\"\""
              body[1]: ReturnStatement[177,209]
                argument: ArrayExpression[184,208]
                  elements[0]: Identifier[185,193] name="diameter"
                  elements[1]: BinaryExpression[195,207] operator="/"
                    left: Identifier[195,203] name="diameter"
                    right: Literal[206,207] value=2 raw="2"
          body[2]: FunctionDeclaration[214,305]
            id: Identifier[223,233] name="readsTwice"
            params: Identifier[234,239] name="value"
            body: BlockStatement[241,305]
              body[0]: VariableDeclaration[245,276] kind="var"
                declarations: VariableDeclarator[249,275]
                  id: Identifier[249,255] name="parsed"
                  init: CallExpression[258,275]
                    callee: Identifier[258,268] name="parseFloat"
                    arguments: Identifier[269,274] name="value"
              body[1]: ReturnStatement[279,302]
                argument: BinaryExpression[286,301] operator="+"
                  left: Identifier[286,292] name="parsed"
                  right: Identifier[295,301] name="parsed"
          body[3]: ExpressionStatement[307,353]
            expression: AssignmentExpression[307,352] operator="="
              left: MemberExpression[307,321]
                object: Identifier[307,313] name="module"
                property: Identifier[314,321] name="exports"
              right: ObjectExpression[324,352]
                properties[0]: Property[326,338] shorthand kind="init"
                  key: Identifier[326,338] name="createCircle"
                  value: Identifier[326,338] name="createCircle"
                properties[1]: Property[340,350] shorthand kind="init"
                  key: Identifier[340,350] name="readsTwice"
                  value: Identifier[340,350] name="readsTwice"
  body[1]: ExpressionStatement[360,448]
    expression: CallExpression[360,447]
      callee: MemberExpression[360,371]
        object: Identifier[360,367] name="console"
        property: Identifier[368,371] name="log"
      arguments[0]: CallExpression[372,414]
        callee: MemberExpression[372,399]
          object: MemberExpression[372,386]
            object: Identifier[372,378] name="module"
            property: Identifier[379,386] name="exports"
          property: Identifier[387,399] name="createCircle"
        arguments: ObjectExpression[400,413]
          properties: Property[402,411] kind="init"
            key: Identifier[402,408] name="radius"
            value: Literal[410,411] value=3 raw="3"
      arguments[1]: CallExpression[416,446]
        callee: MemberExpression[416,441]
          object: MemberExpression[416,430]
            object: Identifier[416,422] name="module"
            property: Identifier[423,430] name="exports"
          property: Identifier[431,441] name="readsTwice"
        arguments: Literal[442,445] value="4" raw="\"4\""
```

## prints {"mode":"minify"}: code

```
(function(){function getSize(value){var parsed=parseFloat(value);return parsed}function createCircle(info){var diameter=getSize(info.radius*2+"");return[diameter,diameter/2]}function readsTwice(value){var parsed=parseFloat(value);return parsed+parsed}module.exports={createCircle:createCircle,readsTwice:readsTwice}})();console.log(module.exports.createCircle({radius:3}),module.exports.readsTwice("4"));
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
module.exports={createCircle:function(info){var diameter=parseFloat(info.radius*2+"");return[diameter,diameter/2]},readsTwice:function(value){var parsed=parseFloat(value);return parsed+parsed}},console.log(module.exports.createCircle({radius:3}),module.exports.readsTwice("4"));
```

## prints {"mode":"minify","ecma":2020,"compress":{},"mangle":false}: code

```
module.exports={createCircle:function(info){var diameter=parseFloat(info.radius*2+``);return[diameter,diameter/2]},readsTwice:function(value){var parsed=parseFloat(value);return parsed+parsed}},console.log(module.exports.createCircle({radius:3}),module.exports.readsTwice(`4`));
```
