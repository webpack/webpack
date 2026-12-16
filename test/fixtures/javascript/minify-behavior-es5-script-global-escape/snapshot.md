## tokenizes: tokens

```
comment[0,72|2,72|0,2]// comment[73,77|77,77|73,77]<!-- var[78,81] name[82,88] =[89,90] num[91,92] ;[92,93] function[94,102] name[103,107] ([107,108] name[108,114] )[114,115] {[116,117] return[118,124] name[125,131] .[131,132] name[132,138] ;[138,139] }[140,141] function[142,150] name[151,155] ([155,156] )[156,157] {[158,159] return[160,166] this[167,171] ;[171,172] }[173,174] function[175,183] name[184,187] ([187,188] )[188,189] {[190,191] return[192,198] {[199,200] name[201,202] :[202,203] this[204,208] }[209,210] ;[210,211] }[212,213] function[214,222] name[223,228] ([228,229] )[229,230] {[231,232] function[233,241] name[242,247] ([247,248] )[248,249] {[250,251] return[252,258] this[259,263] ;[263,264] }[265,266] return[267,273] name[274,279] ;[279,280] }[281,282] var[283,286] name[287,291] =[292,293] [[294,295] this[295,299] ][299,300] ;[300,301] var[302,305] name[306,311] =[312,313] name[314,318] ;[318,319] var[320,323] name[324,330] =[331,332] {[333,334] name[335,339] :[339,340] function[341,349] ([350,351] name[351,356] )[356,357] {[358,359] return[360,366] name[367,372] .[372,373] name[373,379] ;[379,380] }[381,382] }[383,384] ;[384,385] name[386,393] .[393,394] name[394,397] ([397,398] name[398,402] ([402,403] this[403,407] )[407,408] ,[408,409] name[410,414] ([414,415] )[415,416] .[416,417] name[417,423] ,[423,424] name[425,428] ([428,429] )[429,430] .[430,431] name[431,432] .[432,433] name[433,439] ,[439,440] name[441,446] [[446,447] num[447,448] ][448,449] .[449,450] name[450,456] )[456,457] ;[457,458] name[459,466] .[466,467] name[467,470] ([470,471] name[471,475] .[475,476] name[476,480] ([480,481] null[481,485] ,[485,486] this[487,491] )[491,492] ([492,493] )[493,494] ,[494,495] name[496,500] .[500,501] name[501,506] ([506,507] null[507,511] ,[511,512] [[513,514] this[514,518] ][518,519] )[519,520] ,[520,521] name[522,528] .[528,529] name[529,533] ([533,534] this[534,538] )[538,539] )[539,540] ;[540,541] name[542,549] .[549,550] name[550,553] ([553,554] name[554,559] ([559,560] )[560,561] ([561,562] )[562,563] .[563,564] name[564,570] ,[570,571] ([572,573] true[573,577] ?[578,579] this[580,584] :[585,586] {[587,588] }[588,589] )[589,590] .[590,591] name[591,597] ,[597,598] ([599,600] this[600,604] ||[605,607] {[608,609] }[609,610] )[610,611] .[611,612] name[612,618] )[618,619] ;[619,620] name[621,628] .[628,629] name[629,632] ([632,633] name[633,637] .[637,638] name[638,647] ([647,648] name[648,652] ([652,653] this[653,657] )[657,658] ==/!=/===/!==[659,662] num[663,664] &&[665,667] this[668,672] )[672,673] .[673,674] name[674,681] ([681,682] string[682,690|683,689]="leaked" )[690,691] ==/!=/===/!==[692,695] +/-[696,697] num[697,698] )[698,699] ;[699,700] for[701,704] ([705,706] var[706,709] name[710,713] in[714,716] this[717,721] )[721,722] {[723,724] }[724,725] end=726
```

## parses: tree

```
Program[0,726] sourceType="script"
  body[0]: VariableDeclaration[78,93] kind="var"
    declarations: VariableDeclarator[82,92]
      id: Identifier[82,88] name="leaked"
      init: Literal[91,92] value=1 raw="1"
  body[1]: FunctionDeclaration[94,141]
    id: Identifier[103,107] name="read"
    params: Identifier[108,114] name="object"
    body: BlockStatement[116,141]
      body: ReturnStatement[118,139]
        argument: MemberExpression[125,138]
          object: Identifier[125,131] name="object"
          property: Identifier[132,138] name="leaked"
  body[2]: FunctionDeclaration[142,174]
    id: Identifier[151,155] name="glob"
    body: BlockStatement[158,174]
      body: ReturnStatement[160,172]
        argument: ThisExpression[167,171]
  body[3]: FunctionDeclaration[175,213]
    id: Identifier[184,187] name="box"
    body: BlockStatement[190,213]
      body: ReturnStatement[192,211]
        argument: ObjectExpression[199,210]
          properties: Property[201,208] kind="init"
            key: Identifier[201,202] name="g"
            value: ThisExpression[204,208]
  body[4]: FunctionDeclaration[214,282]
    id: Identifier[223,228] name="outer"
    body: BlockStatement[231,282]
      body[0]: FunctionDeclaration[233,266]
        id: Identifier[242,247] name="inner"
        body: BlockStatement[250,266]
          body: ReturnStatement[252,264]
            argument: ThisExpression[259,263]
      body[1]: ReturnStatement[267,280]
        argument: Identifier[274,279] name="inner"
  body[5]: VariableDeclaration[283,301] kind="var"
    declarations: VariableDeclarator[287,300]
      id: Identifier[287,291] name="list"
      init: ArrayExpression[294,300]
        elements: ThisExpression[295,299]
  body[6]: VariableDeclaration[302,319] kind="var"
    declarations: VariableDeclarator[306,318]
      id: Identifier[306,311] name="other"
      init: Identifier[314,318] name="list"
  body[7]: VariableDeclaration[320,385] kind="var"
    declarations: VariableDeclarator[324,384]
      id: Identifier[324,330] name="object"
      init: ObjectExpression[333,384]
        properties: Property[335,382] kind="init"
          key: Identifier[335,339] name="read"
          value: FunctionExpression[341,382]
            params: Identifier[351,356] name="value"
            body: BlockStatement[358,382]
              body: ReturnStatement[360,380]
                argument: MemberExpression[367,379]
                  object: Identifier[367,372] name="value"
                  property: Identifier[373,379] name="leaked"
  body[8]: ExpressionStatement[386,458]
    expression: CallExpression[386,457]
      callee: MemberExpression[386,397]
        object: Identifier[386,393] name="console"
        property: Identifier[394,397] name="log"
      arguments[0]: CallExpression[398,408]
        callee: Identifier[398,402] name="read"
        arguments: ThisExpression[403,407]
      arguments[1]: MemberExpression[410,423]
        object: CallExpression[410,416]
          callee: Identifier[410,414] name="glob"
        property: Identifier[417,423] name="leaked"
      arguments[2]: MemberExpression[425,439]
        object: MemberExpression[425,432]
          object: CallExpression[425,430]
            callee: Identifier[425,428] name="box"
          property: Identifier[431,432] name="g"
        property: Identifier[433,439] name="leaked"
      arguments[3]: MemberExpression[441,456]
        object: MemberExpression[441,449] computed
          object: Identifier[441,446] name="other"
          property: Literal[447,448] value=0 raw="0"
        property: Identifier[450,456] name="leaked"
  body[9]: ExpressionStatement[459,541]
    expression: CallExpression[459,540]
      callee: MemberExpression[459,470]
        object: Identifier[459,466] name="console"
        property: Identifier[467,470] name="log"
      arguments[0]: CallExpression[471,494]
        callee: CallExpression[471,492]
          callee: MemberExpression[471,480]
            object: Identifier[471,475] name="read"
            property: Identifier[476,480] name="bind"
          arguments[0]: Literal[481,485] raw="null"
          arguments[1]: ThisExpression[487,491]
      arguments[1]: CallExpression[496,520]
        callee: MemberExpression[496,506]
          object: Identifier[496,500] name="read"
          property: Identifier[501,506] name="apply"
        arguments[0]: Literal[507,511] raw="null"
        arguments[1]: ArrayExpression[513,519]
          elements: ThisExpression[514,518]
      arguments[2]: CallExpression[522,539]
        callee: MemberExpression[522,533]
          object: Identifier[522,528] name="object"
          property: Identifier[529,533] name="read"
        arguments: ThisExpression[534,538]
  body[10]: ExpressionStatement[542,620]
    expression: CallExpression[542,619]
      callee: MemberExpression[542,553]
        object: Identifier[542,549] name="console"
        property: Identifier[550,553] name="log"
      arguments[0]: MemberExpression[554,570]
        object: CallExpression[554,563]
          callee: CallExpression[554,561]
            callee: Identifier[554,559] name="outer"
        property: Identifier[564,570] name="leaked"
      arguments[1]: MemberExpression[572,597]
        object: ConditionalExpression[573,589]
          test: Literal[573,577] value=true raw="true"
          consequent: ThisExpression[580,584]
          alternate: ObjectExpression[587,589]
        property: Identifier[591,597] name="leaked"
      arguments[2]: MemberExpression[599,618]
        object: LogicalExpression[600,610] operator="||"
          left: ThisExpression[600,604]
          right: ObjectExpression[608,610]
        property: Identifier[612,618] name="leaked"
  body[11]: ExpressionStatement[621,700]
    expression: CallExpression[621,699]
      callee: MemberExpression[621,632]
        object: Identifier[621,628] name="console"
        property: Identifier[629,632] name="log"
      arguments: BinaryExpression[633,698] operator="!=="
        left: CallExpression[633,691]
          callee: MemberExpression[633,681]
            object: CallExpression[633,673]
              callee: MemberExpression[633,647]
                object: Identifier[633,637] name="JSON"
                property: Identifier[638,647] name="stringify"
              arguments: LogicalExpression[648,672] operator="&&"
                left: BinaryExpression[648,664] operator="==="
                  left: CallExpression[648,658]
                    callee: Identifier[648,652] name="read"
                    arguments: ThisExpression[653,657]
                  right: Literal[663,664] value=1 raw="1"
                right: ThisExpression[668,672]
            property: Identifier[674,681] name="indexOf"
          arguments: Literal[682,690] value="leaked" raw="\"leaked\""
        right: UnaryExpression[696,698] prefix operator="-"
          argument: Literal[697,698] value=1 raw="1"
  body[12]: ForInStatement[701,725]
    left: VariableDeclaration[706,713] kind="var"
      declarations: VariableDeclarator[710,713]
        id: Identifier[710,713] name="key"
    right: ThisExpression[717,721]
    body: BlockStatement[723,725]
```

## prints {"mode":"beautify"}: code

```
throws: Unexpected token (2:0)
```

## prints {"mode":"minify","compress":false,"mangle":false,"module":false}: code

```
var leaked=1;function read(object){return object.leaked}function glob(){return this}function box(){return{g:this}}function outer(){function inner(){return this}return inner}var list=[this];var other=list;var object={read:function(value){return value.leaked}};console.log(read(this),glob().leaked,box().g.leaked,other[0].leaked);console.log(read.bind(null,this)(),read.apply(null,[this]),object.read(this));console.log(outer()().leaked,(true?this:{}).leaked,(this||{}).leaked);console.log(JSON.stringify(read(this)===1&&this).indexOf("leaked")!==-1);for(var key in this){}
```

## prints {"mode":"minify","compress":{"pure_getters":false,"pure_conversions":false},"mangle":false,"module":false}: code

```
var leaked=1;function read(object){return object.leaked}function glob(){return this}function box(){return{g:this}}function outer(){return function(){return this}}var list=[this],other=list,object={read:function(value){return value.leaked}};console.log(read(this),glob().leaked,box().g.leaked,other[0].leaked),console.log(read.bind(null,this)(),read.apply(null,[this]),object.read(this)),console.log(outer()().leaked,this.leaked,(this||{}).leaked),console.log(JSON.stringify(read(this)===1&&this).indexOf("leaked")!==-1);for(var key in this);
```

## prints {"mode":"minify","compress":{"pure_getters":false,"pure_conversions":false,"passes":2},"mangle":true,"toplevel":true,"module":false}: code

```
var leaked=1;function read(object){return object.leaked}function glob(){return this}function box(){return{g:this}}function outer(){return function(){return this}}var list=[this],other=list,object={read:function(e){return e.leaked}};console.log(read(this),glob().leaked,box().g.leaked,other[0].leaked),console.log(read.bind(null,this)(),read.apply(null,[this]),object.read(this)),console.log(outer()().leaked,this.leaked,(this||{}).leaked),console.log(JSON.stringify(read(this)===1&&this).indexOf("leaked")!==-1);for(var key in this);
```

## prints {"mode":"minify","compress":{"pure_getters":false,"pure_conversions":false,"side_effects":false,"directives":false},"mangle":false,"module":false}: code

```
var leaked=1;function read(object){return object.leaked}function glob(){return this}function box(){return{g:this}}function outer(){return function(){return this}}var list=[this],other=list,object={read:function(value){return value.leaked}};console.log(read(this),glob().leaked,box().g.leaked,other[0].leaked),console.log(read.bind(null,this)(),read.apply(null,[this]),object.read(this)),console.log(outer()().leaked,this.leaked,(this||{}).leaked),console.log(JSON.stringify(read(this)===1&&this).indexOf("leaked")!==-1);for(var key in this);
```

## prints {"mode":"minify","compress":{"pure_getters":false,"pure_conversions":false,"sequences":false},"mangle":true,"ecma":2020,"format":{"semicolons":false},"module":false}: code

```
var leaked=1
function read(object){return object.leaked}function glob(){return this}function box(){return{g:this}}function outer(){return function(){return this}}var list=[this],other=list,object={read:function(e){return e.leaked}}
console.log(read(this),glob().leaked,box().g.leaked,other[0].leaked)
console.log(read.bind(null,this)(),read.apply(null,[this]),object.read(this))
console.log(outer()().leaked,this.leaked,(this||{}).leaked)
console.log(JSON.stringify(read(this)===1&&this).indexOf("leaked")!==-1)
for(var key in this);
```
