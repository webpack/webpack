## tokenizes: tokens

```
([0,1] function[1,9] ([10,11] )[11,12] {[13,14] function[19,27] name[28,40] ([40,41] name[41,46] )[46,47] {[48,49] return[50,56] name[57,62] +/-[63,64] num[65,66] ;[66,67] }[68,69] function[74,82] name[83,93] ([93,94] name[94,99] )[99,100] {[101,102] return[103,109] name[110,115] +/-[116,117] num[118,119] ;[119,120] }[121,122] function[127,135] name[136,147] ([147,148] name[148,153] )[153,154] {[155,156] return[157,163] name[164,169] +/-[170,171] num[172,173] ;[173,174] }[175,176] name[181,191] .[191,192] name[192,199] =[200,201] class[202,207] {[208,209] name[218,222] ([222,223] name[223,231] =[232,233] name[234,246] )[246,247] {[248,249] return[250,256] name[257,265] ;[265,266] }[267,268] name[277,283] name[284,288] ([288,289] name[289,297] =[298,299] name[300,310] )[310,311] {[312,313] return[314,320] name[321,329] ;[329,330] }[331,332] privateId[341,346|342,346]="read" ([346,347] name[347,355] =[356,357] name[358,369] )[369,370] {[371,372] return[373,379] name[380,388] ;[388,389] }[390,391] name[400,411] ([411,412] )[412,413] {[414,415] return[416,422] this[423,427] .[427,428] privateId[428,433|429,433]="read" ([433,434] )[434,435] ;[435,436] }[437,438] }[443,444] ;[444,445] }[446,447] )[447,448] ([448,449] )[449,450] ;[450,451] const[452,457] name[458,463] =[464,465] new[466,469] name[470,477] ([477,478] )[478,479] ;[479,480] const[481,486] name[487,493] =[494,495] new[496,499] name[500,507] ([507,508] )[508,509] ;[509,510] name[511,518] .[518,519] name[519,522] ([522,523] name[523,528] .[528,529] name[529,533] ([533,534] )[534,535] ==/!=/===/!==[536,539] name[540,546] .[546,547] name[547,551] ([551,552] )[552,553] ,[553,554] name[555,560] .[560,561] name[561,565] ([565,566] )[566,567] ([567,568] num[568,569] )[569,570] )[570,571] ;[571,572] name[573,580] .[580,581] name[581,584] ([584,585] name[585,592] .[592,593] name[593,597] ([597,598] )[598,599] ==/!=/===/!==[600,603] name[604,611] .[611,612] name[612,616] ([616,617] )[617,618] ,[618,619] name[620,627] .[627,628] name[628,632] ([632,633] )[633,634] ([634,635] num[635,636] )[636,637] )[637,638] ;[638,639] name[640,647] .[647,648] name[648,651] ([651,652] name[652,657] .[657,658] name[658,669] ([669,670] )[670,671] ==/!=/===/!==[672,675] name[676,682] .[682,683] name[683,694] ([694,695] )[695,696] ,[696,697] name[698,703] .[703,704] name[704,715] ([715,716] )[716,717] ([717,718] num[718,719] )[719,720] )[720,721] ;[721,722] end=723
```

## parses: tree

```
Program[0,723] sourceType="module"
  body[0]: ExpressionStatement[0,451]
    expression: CallExpression[0,450]
      callee: FunctionExpression[1,447]
        body: BlockStatement[13,447]
          body[0]: FunctionDeclaration[19,69]
            id: Identifier[28,40] name="instanceLoad"
            params: Identifier[41,46] name="value"
            body: BlockStatement[48,69]
              body: ReturnStatement[50,67]
                argument: BinaryExpression[57,66] operator="+"
                  left: Identifier[57,62] name="value"
                  right: Literal[65,66] value=1 raw="1"
          body[1]: FunctionDeclaration[74,122]
            id: Identifier[83,93] name="staticLoad"
            params: Identifier[94,99] name="value"
            body: BlockStatement[101,122]
              body: ReturnStatement[103,120]
                argument: BinaryExpression[110,119] operator="+"
                  left: Identifier[110,115] name="value"
                  right: Literal[118,119] value=2 raw="2"
          body[2]: FunctionDeclaration[127,176]
            id: Identifier[136,147] name="privateLoad"
            params: Identifier[148,153] name="value"
            body: BlockStatement[155,176]
              body: ReturnStatement[157,174]
                argument: BinaryExpression[164,173] operator="+"
                  left: Identifier[164,169] name="value"
                  right: Literal[172,173] value=3 raw="3"
          body[3]: ExpressionStatement[181,445]
            expression: AssignmentExpression[181,444] operator="="
              left: MemberExpression[181,199]
                object: Identifier[181,191] name="globalThis"
                property: Identifier[192,199] name="Service"
              right: ClassExpression[202,444]
                body: ClassBody[208,444]
                  body[0]: MethodDefinition[218,268] kind="method"
                    key: Identifier[218,222] name="read"
                    value: FunctionExpression[222,268]
                      params: AssignmentPattern[223,246]
                        left: Identifier[223,231] name="callback"
                        right: Identifier[234,246] name="instanceLoad"
                      body: BlockStatement[248,268]
                        body: ReturnStatement[250,266]
                          argument: Identifier[257,265] name="callback"
                  body[1]: MethodDefinition[277,332] static kind="method"
                    key: Identifier[284,288] name="read"
                    value: FunctionExpression[288,332]
                      params: AssignmentPattern[289,310]
                        left: Identifier[289,297] name="callback"
                        right: Identifier[300,310] name="staticLoad"
                      body: BlockStatement[312,332]
                        body: ReturnStatement[314,330]
                          argument: Identifier[321,329] name="callback"
                  body[2]: MethodDefinition[341,391] kind="method"
                    key: PrivateIdentifier[341,346] name="read"
                    value: FunctionExpression[346,391]
                      params: AssignmentPattern[347,369]
                        left: Identifier[347,355] name="callback"
                        right: Identifier[358,369] name="privateLoad"
                      body: BlockStatement[371,391]
                        body: ReturnStatement[373,389]
                          argument: Identifier[380,388] name="callback"
                  body[3]: MethodDefinition[400,438] kind="method"
                    key: Identifier[400,411] name="readPrivate"
                    value: FunctionExpression[411,438]
                      body: BlockStatement[414,438]
                        body: ReturnStatement[416,436]
                          argument: CallExpression[423,435]
                            callee: MemberExpression[423,433]
                              object: ThisExpression[423,427]
                              property: PrivateIdentifier[428,433] name="read"
  body[1]: VariableDeclaration[452,480] kind="const"
    declarations: VariableDeclarator[458,479]
      id: Identifier[458,463] name="first"
      init: NewExpression[466,479]
        callee: Identifier[470,477] name="Service"
  body[2]: VariableDeclaration[481,510] kind="const"
    declarations: VariableDeclarator[487,509]
      id: Identifier[487,493] name="second"
      init: NewExpression[496,509]
        callee: Identifier[500,507] name="Service"
  body[3]: ExpressionStatement[511,572]
    expression: CallExpression[511,571]
      callee: MemberExpression[511,522]
        object: Identifier[511,518] name="console"
        property: Identifier[519,522] name="log"
      arguments[0]: BinaryExpression[523,553] operator="==="
        left: CallExpression[523,535]
          callee: MemberExpression[523,533]
            object: Identifier[523,528] name="first"
            property: Identifier[529,533] name="read"
        right: CallExpression[540,553]
          callee: MemberExpression[540,551]
            object: Identifier[540,546] name="second"
            property: Identifier[547,551] name="read"
      arguments[1]: CallExpression[555,570]
        callee: CallExpression[555,567]
          callee: MemberExpression[555,565]
            object: Identifier[555,560] name="first"
            property: Identifier[561,565] name="read"
        arguments: Literal[568,569] value=1 raw="1"
  body[4]: ExpressionStatement[573,639]
    expression: CallExpression[573,638]
      callee: MemberExpression[573,584]
        object: Identifier[573,580] name="console"
        property: Identifier[581,584] name="log"
      arguments[0]: BinaryExpression[585,618] operator="==="
        left: CallExpression[585,599]
          callee: MemberExpression[585,597]
            object: Identifier[585,592] name="Service"
            property: Identifier[593,597] name="read"
        right: CallExpression[604,618]
          callee: MemberExpression[604,616]
            object: Identifier[604,611] name="Service"
            property: Identifier[612,616] name="read"
      arguments[1]: CallExpression[620,637]
        callee: CallExpression[620,634]
          callee: MemberExpression[620,632]
            object: Identifier[620,627] name="Service"
            property: Identifier[628,632] name="read"
        arguments: Literal[635,636] value=1 raw="1"
  body[5]: ExpressionStatement[640,722]
    expression: CallExpression[640,721]
      callee: MemberExpression[640,651]
        object: Identifier[640,647] name="console"
        property: Identifier[648,651] name="log"
      arguments[0]: BinaryExpression[652,696] operator="==="
        left: CallExpression[652,671]
          callee: MemberExpression[652,669]
            object: Identifier[652,657] name="first"
            property: Identifier[658,669] name="readPrivate"
        right: CallExpression[676,696]
          callee: MemberExpression[676,694]
            object: Identifier[676,682] name="second"
            property: Identifier[683,694] name="readPrivate"
      arguments[1]: CallExpression[698,720]
        callee: CallExpression[698,717]
          callee: MemberExpression[698,715]
            object: Identifier[698,703] name="first"
            property: Identifier[704,715] name="readPrivate"
        arguments: Literal[718,719] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
(
  function () {
    function instanceLoad(value) {
      return value + 1;
    }
    function staticLoad(value) {
      return value + 2;
    }
    function privateLoad(value) {
      return value + 3;
    }
    globalThis.Service = class {
      read(callback = instanceLoad) {
        return callback;
      }
      static read(callback = staticLoad) {
        return callback;
      }
      #read(callback = privateLoad) {
        return callback;
      }
      readPrivate() {
        return this.#read();
      }
    };
  }
)();
const first = new Service();
const second = new Service();
console.log(first.read() === second.read(), first.read()(1));
console.log(Service.read() === Service.read(), Service.read()(1));
console.log(
  first.readPrivate() === second.readPrivate(),
  first.readPrivate()(1)
);
```

## prints {"mode":"minify"}: code

```
(function(){function instanceLoad(value){return value+1}function staticLoad(value){return value+2}function privateLoad(value){return value+3}globalThis.Service=class{read(callback=instanceLoad){return callback}static read(callback=staticLoad){return callback}#read(callback=privateLoad){return callback}readPrivate(){return this.#read()}}})();const first=new Service;const second=new Service;console.log(first.read()===second.read(),first.read()(1));console.log(Service.read()===Service.read(),Service.read()(1));console.log(first.readPrivate()===second.readPrivate(),first.readPrivate()(1));
```

## prints {"compress":{"defaults":true,"toplevel":true,"passes":10},"mangle":false,"mode":"minify"}: code

```
function instanceLoad(value){return value+1}function staticLoad(value){return value+2}function privateLoad(value){return value+3}globalThis.Service=class{read(callback=instanceLoad){return callback}static read(callback=staticLoad){return callback}#read(callback=privateLoad){return callback}readPrivate(){return this.#read()}};const first=new Service,second=new Service;console.log(first.read()===second.read(),first.read()(1));console.log(Service.read()===Service.read(),Service.read()(1));console.log(first.readPrivate()===second.readPrivate(),first.readPrivate()(1));
```

## prints {"mode":"copy"}: code

```
(function () {
    function instanceLoad(value) { return value + 1; }
    function staticLoad(value) { return value + 2; }
    function privateLoad(value) { return value + 3; }
    globalThis.Service = class {
        read(callback = instanceLoad) { return callback; }
        static read(callback = staticLoad) { return callback; }
        #read(callback = privateLoad) { return callback; }
        readPrivate() { return this.#read(); }
    };
})();
const first = new Service();
const second = new Service();
console.log(first.read() === second.read(), first.read()(1));
console.log(Service.read() === Service.read(), Service.read()(1));
console.log(first.readPrivate() === second.readPrivate(), first.readPrivate()(1));

```
